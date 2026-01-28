import { createBrowserRouter } from "react-router-dom";

import Layout from "./Layout";
import HomePage from "../pages/HomePage";
import Lesson00Setup from "../lessons/Lesson00Setup";
import Lesson00WebRecap from "../lessons/Lesson00WebRecap";
import Lesson00MentalModel from "../lessons/Lesson00MentalModel";
import Lesson01JSX from "../lessons/Lesson01JSX";
import Lesson02State from "../lessons/Lesson02State";
import Lesson03Effects from "../lessons/Lesson03Effects";
import Lesson04ListsForms from "../lessons/Lesson04ListsForms";
import CaseStudyTasks from "../case-study/CaseStudyTasks";
import CaseStudyTasksSteps from "../case-study/CaseStudyTasksSteps";

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/lesson/00-setup", element: <Lesson00Setup /> },
      { path: "/lesson/00-web-recap", element: <Lesson00WebRecap /> },
      { path: "/lesson/00-mental-model", element: <Lesson00MentalModel /> },
      { path: "/lesson/01-jsx", element: <Lesson01JSX /> },
      { path: "/lesson/02-state", element: <Lesson02State /> },
      { path: "/lesson/03-effects", element: <Lesson03Effects /> },
      { path: "/lesson/04-lists-forms", element: <Lesson04ListsForms /> },
      { path: "/case-study/tasks", element: <CaseStudyTasks /> },
      { path: "/case-study/tasks-steps", element: <CaseStudyTasksSteps /> },
    ],
  },
]);
