import Head from "next/head";
import React, { useState } from "react";
import {
  CommentInput,
  PostsList,
  QuestionSection,
  RelatedPosts,
  Universes,
} from "../components";
import { Header, Sidebar } from "../components/layout";

const QuestionPage: React.FC = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <>
      <Head>
        <title>
          What would you choose: a relationship full of adventures or a peaceful
          one? | BOO
        </title>
        <meta name="description" content="Question of the Day - BOO" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="h-screen bg-boo-dark overflow-hidden">
        {/* Header */}
        <Header onMenuClick={() => setSidebarCollapsed(!sidebarCollapsed)} />

        <div className="flex h-[calc(100vh-57px)] gap-4">
          {/* Left Sidebar - Navigation (Fixed, with footer at bottom) */}
          <Sidebar
            isOpen={!sidebarCollapsed}
            onClose={() => setSidebarCollapsed(true)}
            activeNavItem="home"
            collapsed={sidebarCollapsed}
          />

          {/* Universes Section (Fixed, max height, hidden scrollbar) */}
          <aside className="hidden xl:block w-80 shrink-0 overflow-y-auto scrollbar-hidden py-2 px-3">
            <Universes />
          </aside>

          {/* Main Content (Scrollable independently, hidden scrollbar) */}
          <main className="flex-1 min-w-0 overflow-y-auto scrollbar-hidden py-2">
            <div className="max-w-2xl mx-auto">
              <QuestionSection />
              <CommentInput
                onSubmit={(comment) =>
                  console.log("Comment submitted:", comment)
                }
              />
              <PostsList />
            </div>
          </main>

          {/* Right Sidebar - Related Posts (Fixed, scrollable independently, hidden scrollbar) */}
          <aside className="hidden lg:block w-96 shrink-0 overflow-y-auto scrollbar-hidden py-2 px-4">
            <RelatedPosts />
          </aside>
        </div>
      </div>
    </>
  );
};

export default QuestionPage;
