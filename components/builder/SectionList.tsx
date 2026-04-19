'use client';

import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { restrictToVerticalAxis, restrictToParentElement } from '@dnd-kit/modifiers';
import { useResumeStore } from '@/store/resumeStore';
import { SectionItem } from './SectionItem';
import type { SectionId } from '@/types';

export function SectionList() {
  const { data, reorderSections } = useResumeStore();
  const orderedSections = [...data.sections].sort((a, b) => a.order - b.order);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const ids = orderedSections.map((s) => s.id);
    const oldIndex = ids.indexOf(active.id as SectionId);
    const newIndex = ids.indexOf(over.id as SectionId);

    const newIds = [...ids];
    newIds.splice(oldIndex, 1);
    newIds.splice(newIndex, 0, active.id as SectionId);

    reorderSections(newIds);
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
      modifiers={[restrictToVerticalAxis, restrictToParentElement]}
    >
      <SortableContext items={orderedSections.map((s) => s.id)} strategy={verticalListSortingStrategy}>
        <div className="space-y-1 px-2">
          {orderedSections.map((section) => (
            <SectionItem key={section.id} section={section} />
          ))}
        </div>
      </SortableContext>
    </DndContext>
  );
}
