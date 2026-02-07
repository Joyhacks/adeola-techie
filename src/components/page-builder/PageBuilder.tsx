import { useState, useEffect } from "react";
import {
  DndContext,
  DragOverlay,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragStartEvent,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { supabase } from "@/integrations/supabase/client";
import { PageBlock, BlockType, BlockData, BLOCK_CONFIGS } from "./types";
import { BlockLibrary } from "./BlockLibrary";
import { SortableBlock } from "./SortableBlock";
import { PropertyEditor } from "./PropertyEditor";
import { BlockRenderer } from "./BlockRenderer";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Loader2, Save, Eye, EyeOff } from "lucide-react";

interface PageBuilderProps {
  portfolioId: string | undefined;
  pageKey?: string;
}

export const PageBuilder = ({ portfolioId, pageKey = "home" }: PageBuilderProps) => {
  const [blocks, setBlocks] = useState<PageBlock[]>([]);
  const [selectedBlockId, setSelectedBlockId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [showPreview, setShowPreview] = useState(false);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  useEffect(() => {
    if (portfolioId) {
      loadBlocks();
    }
  }, [portfolioId, pageKey]);

  const loadBlocks = async () => {
    if (!portfolioId) return;
    
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("page_blocks")
        .select("*")
        .eq("portfolio_id", portfolioId)
        .eq("page_key", pageKey)
        .order("display_order", { ascending: true });

      if (error) throw error;
      
      const typedBlocks = (data || []).map(block => ({
        ...block,
        block_type: block.block_type as BlockType,
        block_data: block.block_data as unknown as BlockData,
      })) as PageBlock[];
      setBlocks(typedBlocks);
    } catch (error) {
      console.error("Error loading blocks:", error);
      toast.error("Failed to load page blocks");
    } finally {
      setLoading(false);
    }
  };

  const saveBlocks = async () => {
    if (!portfolioId) return;
    
    setSaving(true);
    try {
      // Delete all existing blocks for this page
      await supabase
        .from("page_blocks")
        .delete()
        .eq("portfolio_id", portfolioId)
        .eq("page_key", pageKey);

      // Insert all current blocks
      if (blocks.length > 0) {
        const blocksToInsert = blocks.map((block, index) => ({
          id: block.id,
          portfolio_id: portfolioId,
          page_key: pageKey,
          block_type: block.block_type,
          block_data: block.block_data as unknown as Record<string, unknown>,
          display_order: index,
          parent_id: block.parent_id,
        }));

        const { error } = await supabase
          .from("page_blocks")
          .insert(blocksToInsert as any);

        if (error) throw error;
      }

      toast.success("Page saved successfully!");
    } catch (error) {
      console.error("Error saving blocks:", error);
      toast.error("Failed to save page");
    } finally {
      setSaving(false);
    }
  };

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(String(event.active.id));
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveId(null);

    if (!over) return;

    // Handle new block from library
    if (String(active.id).startsWith("new-")) {
      const blockType = active.data.current?.type as BlockType;
      const config = BLOCK_CONFIGS.find((c) => c.type === blockType);
      if (!config) return;

      const newBlock: PageBlock = {
        id: crypto.randomUUID(),
        portfolio_id: portfolioId || null,
        page_key: pageKey,
        block_type: blockType,
        block_data: config.defaultData,
        display_order: blocks.length,
        parent_id: null,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      // Find insert position
      const overIndex = blocks.findIndex((b) => b.id === over.id);
      if (overIndex >= 0) {
        const newBlocks = [...blocks];
        newBlocks.splice(overIndex, 0, newBlock);
        setBlocks(newBlocks);
      } else {
        setBlocks([...blocks, newBlock]);
      }

      setSelectedBlockId(newBlock.id);
      return;
    }

    // Handle reordering existing blocks
    if (active.id !== over.id) {
      setBlocks((items) => {
        const oldIndex = items.findIndex((i) => i.id === active.id);
        const newIndex = items.findIndex((i) => i.id === over.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  const handleUpdateBlock = (data: BlockData) => {
    if (!selectedBlockId) return;
    setBlocks((prev) =>
      prev.map((b) =>
        b.id === selectedBlockId ? { ...b, block_data: data } : b
      )
    );
  };

  const handleDeleteBlock = (id: string) => {
    setBlocks((prev) => prev.filter((b) => b.id !== id));
    if (selectedBlockId === id) {
      setSelectedBlockId(null);
    }
  };

  const handleDuplicateBlock = (id: string) => {
    const block = blocks.find((b) => b.id === id);
    if (!block) return;

    const newBlock: PageBlock = {
      ...block,
      id: crypto.randomUUID(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    const index = blocks.findIndex((b) => b.id === id);
    const newBlocks = [...blocks];
    newBlocks.splice(index + 1, 0, newBlock);
    setBlocks(newBlocks);
  };

  const selectedBlock = blocks.find((b) => b.id === selectedBlockId) || null;

  if (!portfolioId) {
    return (
      <div className="flex items-center justify-center h-96 text-muted-foreground">
        Select a portfolio to edit
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  const activeBlock = activeId ? blocks.find((b) => b.id === activeId) : null;

  return (
    <div className="flex h-[calc(100vh-200px)] gap-4">
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        {/* Left sidebar - Block Library */}
        <div className="w-64 bg-card border rounded-lg p-4 overflow-y-auto shrink-0">
          <BlockLibrary />
        </div>

        {/* Main Canvas */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Toolbar */}
          <div className="flex items-center justify-between mb-4 p-3 bg-card border rounded-lg">
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowPreview(!showPreview)}
              >
                {showPreview ? (
                  <>
                    <EyeOff className="w-4 h-4 mr-2" />
                    Edit
                  </>
                ) : (
                  <>
                    <Eye className="w-4 h-4 mr-2" />
                    Preview
                  </>
                )}
              </Button>
            </div>
            <Button onClick={saveBlocks} disabled={saving}>
              {saving ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <Save className="w-4 h-4 mr-2" />
              )}
              Save Page
            </Button>
          </div>

          {/* Canvas area */}
          <div
            className="flex-1 bg-background border rounded-lg overflow-y-auto p-8"
            onClick={() => setSelectedBlockId(null)}
          >
            {showPreview ? (
              // Preview mode
              <div className="max-w-4xl mx-auto space-y-4">
                {blocks.map((block) => (
                  <BlockRenderer
                    key={block.id}
                    type={block.block_type}
                    data={block.block_data}
                    isEditing={false}
                  />
                ))}
                {blocks.length === 0 && (
                  <div className="text-center py-16 text-muted-foreground">
                    No content yet. Add blocks from the left panel.
                  </div>
                )}
              </div>
            ) : (
              // Edit mode
              <div className="max-w-4xl mx-auto pl-12 pr-12">
                <SortableContext
                  items={blocks.map((b) => b.id)}
                  strategy={verticalListSortingStrategy}
                >
                  {blocks.map((block) => (
                    <SortableBlock
                      key={block.id}
                      block={block}
                      isSelected={selectedBlockId === block.id}
                      onSelect={() => setSelectedBlockId(block.id)}
                      onDelete={() => handleDeleteBlock(block.id)}
                      onDuplicate={() => handleDuplicateBlock(block.id)}
                    />
                  ))}
                </SortableContext>

                {blocks.length === 0 && (
                  <div className="text-center py-16 border-2 border-dashed border-muted-foreground/30 rounded-lg">
                    <p className="text-muted-foreground mb-2">
                      Drag blocks here to start building
                    </p>
                    <p className="text-sm text-muted-foreground/70">
                      Or click a block in the library to add it
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Drag Overlay */}
        <DragOverlay>
          {activeBlock && !String(activeId).startsWith("new-") && (
            <div className="bg-card border rounded-lg p-4 shadow-lg opacity-80">
              <BlockRenderer
                type={activeBlock.block_type}
                data={activeBlock.block_data}
                isEditing={true}
              />
            </div>
          )}
        </DragOverlay>
      </DndContext>

      {/* Right sidebar - Property Editor */}
      <div className="w-80 bg-card border rounded-lg overflow-hidden shrink-0">
        <PropertyEditor
          block={selectedBlock}
          onUpdate={handleUpdateBlock}
          onClose={() => setSelectedBlockId(null)}
        />
      </div>
    </div>
  );
};
