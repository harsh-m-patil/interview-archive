import "server-only";

// Read-only development sample from https://interview-archive.vercel.app/questions.
// Focus describes the exercise, not the contributor's job or interview role.
export const previewQuestions = [
  {
    companyName: "Truva",
    description:
      "Use Next.js for the frontend and create a node.js backend api.\nNo need of a database.You can store todos in a in memory array.",
    id: "66f7f208-7ebc-4581-943a-d51e976058e6",
    postedBy: "Harshwardhan",
    postedByImage: "https://avatars.githubusercontent.com/u/135024692?v=4",
    title: "Create a simple todo app.",
    focus: "Full stack",
  },
  {
    companyName: "Truva",
    description:
      "Create a 8 by 8 chessboard.\nAssume every cell contains a knight,when someone clicks on a cell it should highlight all possible moves assuming the piece is knight.No need to provide instructions just create a component.",
    id: "798727eb-e746-4155-b063-1531f602244b",
    postedBy: "Harshwardhan",
    postedByImage: "https://avatars.githubusercontent.com/u/135024692?v=4",
    title: "Simple chessboard in  react.",
    focus: "Frontend",
  },
  {
    companyName: "Writesonic",
    description: "Explain how jwt works.\nHow does it verifies your claim.",
    id: "764872e4-d160-4fa4-8940-9a30ccdf90cb",
    postedBy: "Harshwardhan",
    postedByImage: "https://avatars.githubusercontent.com/u/135024692?v=4",
    title: "JWT",
    focus: "Backend",
  },
  {
    companyName: "Writesonic",
    description:
      "Print i where I is 1 to say a n 10\nEach number should print after I seconds.",
    id: "4b3eff18-1d8b-4577-bbad-cf5c7afca5d4",
    postedBy: "Harshwardhan",
    postedByImage: "https://avatars.githubusercontent.com/u/135024692?v=4",
    title: "JS Interval Question.",
    focus: "Frontend",
  },
  {
    companyName: "Writesonic",
    description:
      "Design database schema for a ai chat app with chat branching feature.",
    id: "bf74293a-7e51-4076-adef-e9e6a36a55a7",
    postedBy: "Harshwardhan",
    postedByImage: "https://avatars.githubusercontent.com/u/135024692?v=4",
    title: "Database Design",
    focus: "Backend",
  },
  {
    companyName: "Writesonic",
    description:
      "1. Explain connection pooling.\n2. How to handle database connections.\n2. Difference between serverless and traditional compute.\n3. Why is redis so fast, if it is fast why don't we use it for everything.\n4. Diffrence between client side and server side caching.\n5. What is Server Side Rendering (SSR) ?\n6. Compare SSR and CSR. Which one to choose and when.\n",
    id: "3771fb29-6636-494a-84c0-bb46f3f040c9",
    postedBy: "Harshwardhan",
    postedByImage: "https://avatars.githubusercontent.com/u/135024692?v=4",
    title: "Resume based questions.",
    focus: "Full stack",
  },
  {
    companyName: "Writesonic",
    description: "Diffrence between react context and redux.",
    id: "477509a6-26e4-4455-b08a-23214f979d28",
    postedBy: "Harshwardhan",
    postedByImage: "https://avatars.githubusercontent.com/u/135024692?v=4",
    title: "State Management",
    focus: "Frontend",
  },
  {
    companyName: "Toddle",
    description: "explain jwt in deep",
    id: "ef7da8f6-c536-4bb5-b58f-5215e81db543",
    postedBy: "Vedant",
    postedByImage:
      "https://lh3.googleusercontent.com/a/ACg8ocL05_WZB3blfrwu5MNzrUlSnUFubZBJ4kfh7taKn55pafVAcA=s96-c",
    title: "How JWT works ?",
    focus: "Backend",
  },
  {
    companyName: null,
    description:
      'During a file upload process, you often see a progress bar or a percentage (e.g., "Uploading... 65%") shown in the UI. How is this upload progress percentage calculated and displayed dynamically?\n\nWhat events or mechanisms are used to track the progress?\n\nHow does the frontend know how much of the file has been uploaded?\n\nExplain how this is typically handled in a web application using JavaScript and an API like XMLHttpRequest or fetch.\n\nYou may also briefly mention how this could be implemented with modern frameworks or libraries if applicable.',
    id: "8f2867a5-8534-4663-bd52-cb014d0cdaa0",
    postedBy: "VIGHNESH BARAGE",
    postedByImage:
      "https://lh3.googleusercontent.com/a/ACg8ocKVfKcbyS8LgvX7bNHfvsfq8Tttj1-W6Oq4LQSi-LfV916IMQ=s96-c",
    title:
      "How is the Loading or Upload Progress Percentage Displayed in a UI During File Upload?",
    focus: "Frontend",
  },
  {
    companyName: "IDFC",
    description:
      "How does a WhatsApp message get delivered from one user’s device to another, and what network protocols are involved in the process?",
    id: "abca0e71-bffe-4bfe-925b-8bc16328fd46",
    postedBy: "VIGHNESH BARAGE",
    postedByImage:
      "https://lh3.googleusercontent.com/a/ACg8ocKVfKcbyS8LgvX7bNHfvsfq8Tttj1-W6Oq4LQSi-LfV916IMQ=s96-c",
    title: "Working of WhatsApp Message Delivery and the Protocols Involved",
    focus: "Backend",
  },
  {
    companyName: "IDFC",
    description:
      "The company ABC Corp is releasing K new stocks for its loyal customers.\nThere are N customers waiting to get these stocks, and each customer has a specific arrival time and a demand for the number of stocks they want.\n\nABC Corp distributes the stocks according to the following rules:\n\nCustomers are served in the order of arrival time (earlier arrivals first).\n\nIf two or more customers arrive at the same time, they are sorted in ascending order of their names (lexicographically).\n\nFor customers arriving at the same time, stocks are distributed in a circular (round-robin) manner — each customer receives one stock at a time in order until either all demands are met or all stocks are exhausted.\n\nABC Corp wants you to determine how many stocks each customer will receive and how many stocks remain undistributed.",
    id: "dd08eaf7-a324-443b-aa84-ad16fdc0c22a",
    postedBy: "VIGHNESH BARAGE",
    postedByImage:
      "https://lh3.googleusercontent.com/a/ACg8ocKVfKcbyS8LgvX7bNHfvsfq8Tttj1-W6Oq4LQSi-LfV916IMQ=s96-c",
    title: "Problem – ABC Stock Distribution",
    focus: "Software engineering",
  },
  {
    companyName: "Truva",
    description:
      "What is cors and how does it work.\nWho performs the origin check.",
    id: "04708cd8-9759-4272-9253-5614de7f2aeb",
    postedBy: "Harshwardhan",
    postedByImage: "https://avatars.githubusercontent.com/u/135024692?v=4",
    title: "Explain cors.",
    focus: "Full stack",
  },
  {
    companyName: "Typeface",
    description:
      "Given two arrrays of equal length n.\nContruct a matrix of n*n where mat[i][j] = arr1[i]^arr2[j] where ^ is the xor operation.\nReturn the sum of all the elements of the matrix.\nThe number can be large so return it by taking a mod with 10 pow 9 + 7",
    id: "71e1133c-5f38-4ec1-8f40-f852539c5e54",
    postedBy: "Harshwardhan",
    postedByImage: "https://avatars.githubusercontent.com/u/135024692?v=4",
    title: "matrixXORSum",
    focus: "Software engineering",
  },
  {
    companyName: "Typeface",
    description:
      "given an array responseTime of length n where each responseTime[i] is the responseTime and the each subset of the array is a pipeline.\ncalculate a value maxResponse(from the subset a.k.a pipeline) * length of pipeline.\nSum of such values for each pipeline and return them as a number modulo (10^9 + 7)",
    id: "e9dafa4f-9378-4f65-8366-62d42f94904e",
    postedBy: "Harshwardhan",
    postedByImage: "https://avatars.githubusercontent.com/u/135024692?v=4",
    title: "getResponsePiplelineVal",
    focus: "Software engineering",
  },
];

export type PreviewQuestion = (typeof previewQuestions)[number];
