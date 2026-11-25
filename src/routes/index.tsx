import { createFileRoute } from "@tanstack/react-router";
import { DiaryApp } from "@/components/diary/DiaryApp";

export const Route = createFileRoute("/")({ component: DiaryApp });
