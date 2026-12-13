"use server";

import { eq } from "drizzle-orm";
import { headers } from "next/headers";
import type z from "zod";
import { db } from "@/db";
import { user } from "@/db/schema/auth";
import {
  companiesTable,
  questionRolesTable,
  questionsTable,
} from "@/db/schema/questions";
import { auth } from "@/lib/auth";
import type { postQuestionSchema } from "@/lib/zod-schemas";

// biome-ignore lint/correctness/noUnusedVariables: Will be fixed after adding multiselect for tags
type postQuestionFormData = z.infer<typeof postQuestionSchema>;

type createQuestionResponse =
  | {
      status: "success";
      message: string;
      prevState?: {
        title: string | null;
        description: string | null;
        company: string | null;
        role: string | null;
      };
      data: {
        id: string;
      };
    }
  | {
      status: "failed";
      message: string;
      prevState?: {
        title: string | null;
        description: string | null;
        company: string | null;
        role: string | null;
      };
    };

// TODO: change to a api endpoint later to be able to return http status codes like 400,401
// By default server actions only return 200 and 500 and 404 and be returned using the
// notFound() function from "next/navigation"
export async function createQuestion(
  _: unknown,
  formData: FormData
): Promise<createQuestionResponse> {
  const title = String(formData.get("title") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const company = String(formData.get("company") ?? "");
  const role = String(formData.get("role") ?? "");
  const prevState = { title, description, company, role };
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) {
      return {
        status: "failed",
        message: "Please sign in to post.",
        prevState,
      };
    }
    if (!(title && description)) {
      return {
        status: "failed",
        message: "Enter a question and its details.",
        prevState,
      };
    }

    const id = crypto.randomUUID();
    const insert = db.insert(questionsTable).values({
      id,
      title,
      description,
      companyId: company && company !== "all" ? company : null,
      postedBy: session.session.userId,
    });
    if (role && role !== "all") {
      await db.batch([
        insert,
        db.insert(questionRolesTable).values({ questionId: id, roleId: role }),
      ]);
    } else {
      await insert;
    }

    return {
      status: "success",
      message: "Question created successfully",
      data: { id },
    };
  } catch (error) {
    console.error(error);
    return {
      status: "failed",
      message: "Failed to create question",
      prevState,
    };
  }
}

export async function getQuestion(questionId: string) {
  "use server";
  try {
    const [question] = await db
      .select({
        id: questionsTable.id,
        title: questionsTable.title,
        description: questionsTable.description,
        company: companiesTable.name,
        aiAnswer: questionsTable.aiAnswer,
        userName: user.name,
        userImage: user.image,
      })
      .from(questionsTable)
      .leftJoin(companiesTable, eq(companiesTable.id, questionsTable.companyId))
      .leftJoin(user, eq(user.id, questionsTable.postedBy))
      .where(eq(questionsTable.id, questionId));

    if (!question) {
      return {
        status: "failed",
        reason: "NOT_FOUND",
        message: "Question not found",
        data: null,
      } as const;
    }

    return {
      status: "success",
      message: "Question fetched successfully",
      data: question,
    } as const;
  } catch (error) {
    console.error(error);
    return {
      status: "failed",
      reason: "INTERNAL_SERVER_ERROR",
      message: "Failed to fetch question",
      data: null,
    } as const;
  }
}
