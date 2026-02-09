import { useState, useEffect } from "react";
import { PageBlock, BlockData, BLOCK_CONFIGS } from "./types";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ImageUpload } from "@/components/admin/ImageUpload";
import { X, Plus, Trash2 } from "lucide-react";

interface PropertyEditorProps {
  block: PageBlock | null;
  onUpdate: (data: BlockData) => void;
  onClose: () => void;
}

export const PropertyEditor = ({ block, onUpdate, onClose }: PropertyEditorProps) => {
  const [data, setData] = useState<BlockData | null>(null);

  useEffect(() => {
    if (block) {
      setData(block.block_data as BlockData);
    }
  }, [block]);

  if (!block || !data) {
    return (
      <div className="h-full flex items-center justify-center text-muted-foreground text-sm">
        Select a block to edit its properties
      </div>
    );
  }

  const updateField = (field: string, value: any) => {
    const newData = { ...data, [field]: value };
    setData(newData);
    onUpdate(newData);
  };

  const config = BLOCK_CONFIGS.find(c => c.type === block.block_type);

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between p-4 border-b">
        <h3 className="font-semibold">{config?.label || block.block_type}</h3>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X className="w-4 h-4" />
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Heading Block */}
        {block.block_type === 'heading' && (
          <>
            <div className="space-y-2">
              <Label>Text</Label>
              <Input
                value={(data as any).text || ''}
                onChange={(e) => updateField('text', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Level</Label>
              <Select value={(data as any).level} onValueChange={(v) => updateField('level', v)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="h1">Heading 1</SelectItem>
                  <SelectItem value="h2">Heading 2</SelectItem>
                  <SelectItem value="h3">Heading 3</SelectItem>
                  <SelectItem value="h4">Heading 4</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Alignment</Label>
              <Select value={(data as any).alignment} onValueChange={(v) => updateField('alignment', v)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="left">Left</SelectItem>
                  <SelectItem value="center">Center</SelectItem>
                  <SelectItem value="right">Right</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </>
        )}

        {/* Text Block */}
        {block.block_type === 'text' && (
          <>
            <div className="space-y-2">
              <Label>Content</Label>
              <Textarea
                value={(data as any).content || ''}
                onChange={(e) => updateField('content', e.target.value)}
                rows={5}
              />
            </div>
            <div className="space-y-2">
              <Label>Alignment</Label>
              <Select value={(data as any).alignment} onValueChange={(v) => updateField('alignment', v)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="left">Left</SelectItem>
                  <SelectItem value="center">Center</SelectItem>
                  <SelectItem value="right">Right</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </>
        )}

        {/* Image Block */}
        {block.block_type === 'image' && (
          <>
            <div className="space-y-2">
              <Label>Image</Label>
              <ImageUpload
                value={(data as any).src || ''}
                onChange={(url) => updateField('src', url)}
                folder="blocks"
              />
            </div>
            <div className="space-y-2">
              <Label>Alt Text</Label>
              <Input
                value={(data as any).alt || ''}
                onChange={(e) => updateField('alt', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Object Fit</Label>
              <Select value={(data as any).objectFit || 'cover'} onValueChange={(v) => updateField('objectFit', v)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="cover">Cover</SelectItem>
                  <SelectItem value="contain">Contain</SelectItem>
                  <SelectItem value="fill">Fill</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </>
        )}

        {/* Button Block */}
        {block.block_type === 'button' && (
          <>
            <div className="space-y-2">
              <Label>Button Text</Label>
              <Input
                value={(data as any).text || ''}
                onChange={(e) => updateField('text', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>URL</Label>
              <Input
                value={(data as any).url || ''}
                onChange={(e) => updateField('url', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Variant</Label>
              <Select value={(data as any).variant} onValueChange={(v) => updateField('variant', v)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="default">Primary</SelectItem>
                  <SelectItem value="secondary">Secondary</SelectItem>
                  <SelectItem value="outline">Outline</SelectItem>
                  <SelectItem value="ghost">Ghost</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Size</Label>
              <Select value={(data as any).size} onValueChange={(v) => updateField('size', v)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="sm">Small</SelectItem>
                  <SelectItem value="default">Default</SelectItem>
                  <SelectItem value="lg">Large</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </>
        )}

        {/* Spacer Block */}
        {block.block_type === 'spacer' && (
          <div className="space-y-2">
            <Label>Height</Label>
            <Input
              value={(data as any).height || '2rem'}
              onChange={(e) => updateField('height', e.target.value)}
              placeholder="2rem, 50px, etc."
            />
          </div>
        )}

        {/* Hero Block */}
        {block.block_type === 'hero' && (
          <>
            <div className="space-y-2">
              <Label>Title</Label>
              <Input
                value={(data as any).title || ''}
                onChange={(e) => updateField('title', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Subtitle</Label>
              <Textarea
                value={(data as any).subtitle || ''}
                onChange={(e) => updateField('subtitle', e.target.value)}
                rows={3}
              />
            </div>
            <div className="space-y-2">
              <Label>Background Image</Label>
              <ImageUpload
                value={(data as any).backgroundImage || ''}
                onChange={(url) => updateField('backgroundImage', url)}
                folder="blocks"
              />
            </div>
            <div className="space-y-2">
              <Label>CTA Button Text</Label>
              <Input
                value={(data as any).ctaText || ''}
                onChange={(e) => updateField('ctaText', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>CTA Button URL</Label>
              <Input
                value={(data as any).ctaUrl || ''}
                onChange={(e) => updateField('ctaUrl', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Min Height</Label>
              <Input
                value={(data as any).minHeight || '60vh'}
                onChange={(e) => updateField('minHeight', e.target.value)}
              />
            </div>
          </>
        )}

        {/* CTA Block */}
        {block.block_type === 'cta' && (
          <>
            <div className="space-y-2">
              <Label>Title</Label>
              <Input
                value={(data as any).title || ''}
                onChange={(e) => updateField('title', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                value={(data as any).description || ''}
                onChange={(e) => updateField('description', e.target.value)}
                rows={3}
              />
            </div>
            <div className="space-y-2">
              <Label>Button Text</Label>
              <Input
                value={(data as any).buttonText || ''}
                onChange={(e) => updateField('buttonText', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Button URL</Label>
              <Input
                value={(data as any).buttonUrl || ''}
                onChange={(e) => updateField('buttonUrl', e.target.value)}
              />
            </div>
          </>
        )}

        {/* Testimonial Block */}
        {block.block_type === 'testimonial' && (
          <>
            <div className="space-y-2">
              <Label>Quote</Label>
              <Textarea
                value={(data as any).quote || ''}
                onChange={(e) => updateField('quote', e.target.value)}
                rows={4}
              />
            </div>
            <div className="space-y-2">
              <Label>Author Name</Label>
              <Input
                value={(data as any).author || ''}
                onChange={(e) => updateField('author', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Role / Company</Label>
              <Input
                value={(data as any).role || ''}
                onChange={(e) => updateField('role', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Avatar</Label>
              <ImageUpload
                value={(data as any).avatar || ''}
                onChange={(url) => updateField('avatar', url)}
                folder="blocks"
              />
            </div>
          </>
        )}

        {/* Stats Block */}
        {block.block_type === 'stats' && (
          <div className="space-y-4">
            <Label>Statistics</Label>
            {((data as any).stats || []).map((stat: any, index: number) => (
              <div key={index} className="flex gap-2 items-start">
                <div className="flex-1 space-y-2">
                  <Input
                    placeholder="Value (e.g., 100+)"
                    value={stat.value || ''}
                    onChange={(e) => {
                      const stats = [...(data as any).stats];
                      stats[index] = { ...stats[index], value: e.target.value };
                      updateField('stats', stats);
                    }}
                  />
                  <Input
                    placeholder="Label"
                    value={stat.label || ''}
                    onChange={(e) => {
                      const stats = [...(data as any).stats];
                      stats[index] = { ...stats[index], label: e.target.value };
                      updateField('stats', stats);
                    }}
                  />
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => {
                    const stats = (data as any).stats.filter((_: any, i: number) => i !== index);
                    updateField('stats', stats);
                  }}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))}
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                const stats = [...((data as any).stats || []), { value: '', label: '' }];
                updateField('stats', stats);
              }}
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Stat
            </Button>
          </div>
        )}

        {/* Features Block */}
        {block.block_type === 'features' && (
          <>
            <div className="space-y-2">
              <Label>Columns</Label>
              <Select 
                value={String((data as any).columns)} 
                onValueChange={(v) => updateField('columns', Number(v))}
              >
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="2">2 Columns</SelectItem>
                  <SelectItem value="3">3 Columns</SelectItem>
                  <SelectItem value="4">4 Columns</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-4">
              <Label>Features</Label>
              {((data as any).features || []).map((feature: any, index: number) => (
                <div key={index} className="space-y-2 p-3 border rounded-lg">
                  <div className="flex justify-between">
                    <span className="text-sm font-medium">Feature {index + 1}</span>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6"
                      onClick={() => {
                        const features = (data as any).features.filter((_: any, i: number) => i !== index);
                        updateField('features', features);
                      }}
                    >
                      <Trash2 className="w-3 h-3" />
                    </Button>
                  </div>
                  <Input
                    placeholder="Title"
                    value={feature.title || ''}
                    onChange={(e) => {
                      const features = [...(data as any).features];
                      features[index] = { ...features[index], title: e.target.value };
                      updateField('features', features);
                    }}
                  />
                  <Textarea
                    placeholder="Description"
                    value={feature.description || ''}
                    rows={2}
                    onChange={(e) => {
                      const features = [...(data as any).features];
                      features[index] = { ...features[index], description: e.target.value };
                      updateField('features', features);
                    }}
                  />
                </div>
              ))}
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  const features = [...((data as any).features || []), { title: '', description: '' }];
                  updateField('features', features);
                }}
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Feature
              </Button>
            </div>
          </>
        )}

        {/* Divider Block */}
        {block.block_type === 'divider' && (
          <>
            <div className="space-y-2">
              <Label>Style</Label>
              <Select value={(data as any).style} onValueChange={(v) => updateField('style', v)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="solid">Solid</SelectItem>
                  <SelectItem value="dashed">Dashed</SelectItem>
                  <SelectItem value="dotted">Dotted</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Margin</Label>
              <Input
                value={(data as any).margin || '2rem'}
                onChange={(e) => updateField('margin', e.target.value)}
              />
            </div>
          </>
        )}

        {/* Gallery Block */}
        {block.block_type === 'gallery' && (
          <>
            <div className="space-y-2">
              <Label>Columns</Label>
              <Select 
                value={String((data as any).columns)} 
                onValueChange={(v) => updateField('columns', Number(v))}
              >
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="2">2 Columns</SelectItem>
                  <SelectItem value="3">3 Columns</SelectItem>
                  <SelectItem value="4">4 Columns</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Gap</Label>
              <Input
                value={(data as any).gap || '1rem'}
                onChange={(e) => updateField('gap', e.target.value)}
              />
            </div>
            <div className="space-y-4">
              <Label>Images</Label>
              {((data as any).images || []).map((image: any, index: number) => (
                <div key={index} className="space-y-2 p-3 border rounded-lg">
                  <div className="flex justify-between">
                    <span className="text-sm font-medium">Image {index + 1}</span>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6"
                      onClick={() => {
                        const images = (data as any).images.filter((_: any, i: number) => i !== index);
                        updateField('images', images);
                      }}
                    >
                      <Trash2 className="w-3 h-3" />
                    </Button>
                  </div>
                  <ImageUpload
                    value={image.src || ''}
                    onChange={(url) => {
                      const images = [...(data as any).images];
                      images[index] = { ...images[index], src: url };
                      updateField('images', images);
                    }}
                    folder="blocks"
                  />
                  <Input
                    placeholder="Alt text"
                    value={image.alt || ''}
                    onChange={(e) => {
                      const images = [...(data as any).images];
                      images[index] = { ...images[index], alt: e.target.value };
                      updateField('images', images);
                    }}
                  />
                </div>
              ))}
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  const images = [...((data as any).images || []), { src: '', alt: '' }];
                  updateField('images', images);
                }}
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Image
              </Button>
            </div>
          </>
        )}

        {/* Video Embed Block */}
        {block.block_type === 'video-embed' && (
          <>
            <div className="space-y-2">
              <Label>Video URL</Label>
              <Input
                value={(data as any).url || ''}
                onChange={(e) => updateField('url', e.target.value)}
                placeholder="YouTube or Vimeo URL"
              />
            </div>
            <div className="space-y-2">
              <Label>Aspect Ratio</Label>
              <Select value={(data as any).aspectRatio || '16:9'} onValueChange={(v) => updateField('aspectRatio', v)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="16:9">16:9</SelectItem>
                  <SelectItem value="4:3">4:3</SelectItem>
                  <SelectItem value="1:1">1:1</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </>
        )}

        {/* Accordion Block */}
        {block.block_type === 'accordion' && (
          <div className="space-y-4">
            <Label>Items</Label>
            {((data as any).items || []).map((item: any, index: number) => (
              <div key={index} className="space-y-2 p-3 border rounded-lg">
                <div className="flex justify-between">
                  <span className="text-sm font-medium">Item {index + 1}</span>
                  <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => {
                    const items = (data as any).items.filter((_: any, i: number) => i !== index);
                    updateField('items', items);
                  }}>
                    <Trash2 className="w-3 h-3" />
                  </Button>
                </div>
                <Input
                  placeholder="Title"
                  value={item.title || ''}
                  onChange={(e) => {
                    const items = [...(data as any).items];
                    items[index] = { ...items[index], title: e.target.value };
                    updateField('items', items);
                  }}
                />
                <Textarea
                  placeholder="Content"
                  value={item.content || ''}
                  rows={2}
                  onChange={(e) => {
                    const items = [...(data as any).items];
                    items[index] = { ...items[index], content: e.target.value };
                    updateField('items', items);
                  }}
                />
              </div>
            ))}
            <Button variant="outline" size="sm" onClick={() => {
              const items = [...((data as any).items || []), { title: '', content: '' }];
              updateField('items', items);
            }}>
              <Plus className="w-4 h-4 mr-2" /> Add Item
            </Button>
          </div>
        )}

        {/* Pricing Table Block */}
        {block.block_type === 'pricing-table' && (
          <div className="space-y-4">
            <Label>Plans</Label>
            {((data as any).plans || []).map((plan: any, index: number) => (
              <div key={index} className="space-y-2 p-3 border rounded-lg">
                <div className="flex justify-between">
                  <span className="text-sm font-medium">Plan {index + 1}</span>
                  <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => {
                    const plans = (data as any).plans.filter((_: any, i: number) => i !== index);
                    updateField('plans', plans);
                  }}>
                    <Trash2 className="w-3 h-3" />
                  </Button>
                </div>
                <Input placeholder="Plan name" value={plan.name || ''} onChange={(e) => {
                  const plans = [...(data as any).plans];
                  plans[index] = { ...plans[index], name: e.target.value };
                  updateField('plans', plans);
                }} />
                <div className="flex gap-2">
                  <Input placeholder="Price" value={plan.price || ''} onChange={(e) => {
                    const plans = [...(data as any).plans];
                    plans[index] = { ...plans[index], price: e.target.value };
                    updateField('plans', plans);
                  }} />
                  <Input placeholder="Period" value={plan.period || ''} onChange={(e) => {
                    const plans = [...(data as any).plans];
                    plans[index] = { ...plans[index], period: e.target.value };
                    updateField('plans', plans);
                  }} />
                </div>
                <Input placeholder="Button text" value={plan.buttonText || ''} onChange={(e) => {
                  const plans = [...(data as any).plans];
                  plans[index] = { ...plans[index], buttonText: e.target.value };
                  updateField('plans', plans);
                }} />
                <Input placeholder="Button URL" value={plan.buttonUrl || ''} onChange={(e) => {
                  const plans = [...(data as any).plans];
                  plans[index] = { ...plans[index], buttonUrl: e.target.value };
                  updateField('plans', plans);
                }} />
                <div className="flex items-center gap-2">
                  <input type="checkbox" checked={plan.highlighted || false} onChange={(e) => {
                    const plans = [...(data as any).plans];
                    plans[index] = { ...plans[index], highlighted: e.target.checked };
                    updateField('plans', plans);
                  }} />
                  <span className="text-sm">Highlighted</span>
                </div>
                <div className="space-y-1">
                  <span className="text-xs text-muted-foreground">Features (one per line)</span>
                  <Textarea
                    value={(plan.features || []).join('\n')}
                    rows={3}
                    onChange={(e) => {
                      const plans = [...(data as any).plans];
                      plans[index] = { ...plans[index], features: e.target.value.split('\n') };
                      updateField('plans', plans);
                    }}
                  />
                </div>
              </div>
            ))}
            <Button variant="outline" size="sm" onClick={() => {
              const plans = [...((data as any).plans || []), { name: '', price: '', features: [], buttonText: 'Get Started' }];
              updateField('plans', plans);
            }}>
              <Plus className="w-4 h-4 mr-2" /> Add Plan
            </Button>
          </div>
        )}

        {/* Contact Form Block */}
        {block.block_type === 'contact-form' && (
          <>
            <div className="space-y-2">
              <Label>Title</Label>
              <Input value={(data as any).title || ''} onChange={(e) => updateField('title', e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea value={(data as any).description || ''} onChange={(e) => updateField('description', e.target.value)} rows={2} />
            </div>
            <div className="space-y-2">
              <Label>Submit Button Text</Label>
              <Input value={(data as any).submitText || 'Send Message'} onChange={(e) => updateField('submitText', e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Fields</Label>
              {['name', 'email', 'phone', 'subject', 'message'].map((field) => (
                <div key={field} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={((data as any).fields || []).includes(field)}
                    onChange={(e) => {
                      const fields = [...((data as any).fields || [])];
                      if (e.target.checked) {
                        fields.push(field);
                      } else {
                        const idx = fields.indexOf(field);
                        if (idx >= 0) fields.splice(idx, 1);
                      }
                      updateField('fields', fields);
                    }}
                  />
                  <span className="text-sm capitalize">{field}</span>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};
