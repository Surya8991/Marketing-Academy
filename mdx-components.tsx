import type { MDXComponents } from "mdx/types";
import type { ComponentPropsWithoutRef } from "react";
import Mermaid from "@/components/Mermaid";
import Callout from "@/components/Callout";
import ResourceList from "@/components/ResourceList";
import PracticeCheck from "@/components/PracticeCheck";
import { ExampleLink } from "@/components/LessonExamples";
import DiagramBlock from "@/components/DiagramBlock";
import { LessonFlow } from "@/components/diagrams/LessonFlow";
import { VerticalFlow } from "@/components/diagrams/VerticalFlow";
import { LessonSequence } from "@/components/diagrams/LessonSequence";
import { PriorityDiagram, MigrationDiagram } from "@/components/diagrams/DataDiagrams";
import { SearchResultsDiagram, SearchIntentDiagram, TechnicalSeoDiagram, MindMap } from "@/components/diagrams/SearchDiagrams";
import { HabitLoopDiagram, PreferenceDiagram, TrackingDiagram } from "@/components/diagrams/JourneyDiagrams";
import InAction from "@/components/InAction";
import RoasCalculator from "@/components/interactive/RoasCalculator";
import HeadlineTester from "@/components/interactive/HeadlineTester";
import KeywordResearchLab from "@/components/interactive/KeywordResearchLab";
import FunnelAnalysisLab from "@/components/interactive/FunnelAnalysisLab";
import AbTestLab from "@/components/interactive/AbTestLab";
import LtvCacLab from "@/components/interactive/LtvCacLab";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    ...components,
    Mermaid,
    Callout,
    ResourceList,
    // Only the lesson route may mount the graded quiz.
    Quiz: PracticeCheck,
    PracticeCheck,
    ExampleLink,
    DiagramBlock,
    LessonFlow,
    VerticalFlow,
    MindMap,
    LessonSequence,
    PriorityDiagram,
    MigrationDiagram,
    SearchResultsDiagram,
    SearchIntentDiagram,
    TechnicalSeoDiagram,
    HabitLoopDiagram,
    PreferenceDiagram,
    TrackingDiagram,
    InAction,
    RoasCalculator,
    HeadlineTester,
    KeywordResearchLab,
    FunnelAnalysisLab,
    AbTestLab,
    LtvCacLab,
    // The lesson page header already renders the title as the page's one H1.
    h1: () => null,
    table: (props: ComponentPropsWithoutRef<"table">) => (
      <div className="overflow-x-auto my-6 rounded-lg border border-[var(--border)]">
        <table {...props} className="my-0 border-0 rounded-lg" />
      </div>
    ),
  };
}
