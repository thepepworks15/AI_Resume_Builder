import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy, arrayMove } from '@dnd-kit/sortable';
import { restrictToVerticalAxis } from '@dnd-kit/modifiers';
import useResumeStore from '../../store/resumeStore';
import SectionItem from './SectionItem';

const SECTION_LABELS = {
  personalInfo: 'Personal Info',
  summary: 'Summary',
  experience: 'Experience',
  education: 'Education',
  skills: 'Skills',
  projects: 'Projects',
  certifications: 'Certifications',
};

export default function SectionList() {
  const sectionOrder = useResumeStore((s) => s.activeResume?.sectionOrder || []);
  const reorderSections = useResumeStore((s) => s.reorderSections);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor)
  );

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (active.id !== over?.id) {
      const oldIndex = sectionOrder.indexOf(active.id);
      const newIndex = sectionOrder.indexOf(over.id);
      reorderSections(arrayMove(sectionOrder, oldIndex, newIndex));
    }
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
      modifiers={[restrictToVerticalAxis]}
    >
      <SortableContext items={sectionOrder} strategy={verticalListSortingStrategy}>
        <div className="space-y-3">
          {sectionOrder.map((sectionId) => (
            <SectionItem
              key={sectionId}
              id={sectionId}
              label={SECTION_LABELS[sectionId] || sectionId}
            />
          ))}
        </div>
      </SortableContext>
    </DndContext>
  );
}
