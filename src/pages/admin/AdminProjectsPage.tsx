import React, { useState } from 'react';
import { usePortfolioData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { activityLogService } from '../../services/activityLogService';
import { uploadFileToStorage, STORAGE_BUCKETS } from '../../lib/supabase';
import { ProjectRow } from '../../types/database';
import { GlassCard, GlassBadge, GlassButton, GlassInput, GlassTextarea } from '../../components/ui';
import {
  Plus,
  Trash2,
  Edit2,
  ExternalLink,
  Upload,
  X,
  Star,
  Eye,
  ArrowUp,
  ArrowDown,
  Github,
} from 'lucide-react';

export const AdminProjectsPage: React.FC = () => {
  const { projects, addProject, updateProject, deleteProject } = usePortfolioData();
  const { showToast } = useToast();

  const [editingProject, setEditingProject] = useState<Partial<ProjectRow> | null>(null);
  const [techStackInput, setTechStackInput] = useState('');
  const [featuresInput, setFeaturesInput] = useState('');
  const [architectureInput, setArchitectureInput] = useState('');
  const [galleryImagesInput, setGalleryImagesInput] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const handleStartCreate = () => {
    const newId = `project-${Date.now()}`;
    setEditingProject({
      id: newId,
      title: '',
      category: 'Full Stack',
      tagline: '',
      description: '',
      image: '/projects/project-1.webp',
      logo: '',
      gallery_images: [],
      tech_stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
      features: [],
      architecture: [],
      github_url: 'https://github.com/',
      live_url: 'https://',
      status: 'Live & Operational',
      featured: false,
      sort_order: projects.length + 1,
    });
    setTechStackInput('React, TypeScript, Node.js, PostgreSQL');
    setFeaturesInput('');
    setArchitectureInput('');
    setGalleryImagesInput('');
  };

  const handleStartEdit = (p: any) => {
    setEditingProject({
      id: p.id,
      title: p.title,
      category: p.category,
      tagline: p.tagline,
      description: p.description,
      image: p.image,
      logo: p.logo || '',
      gallery_images: p.galleryImages || p.gallery_images || [],
      tech_stack: p.techStack || p.tech_stack || [],
      features: p.features || [],
      architecture: p.architecture || [],
      live_url: p.liveUrl || p.live_url || '',
      github_url: p.githubUrl || p.github_url || '',
      status: p.status || 'Live & Operational',
      featured: p.featured || false,
      sort_order: p.sortOrder || p.sort_order || 0,
    });
    setTechStackInput((p.techStack || p.tech_stack || []).join(', '));
    setFeaturesInput((p.features || []).join('\n'));
    setArchitectureInput((p.architecture || []).join('\n'));
    setGalleryImagesInput((p.galleryImages || p.gallery_images || []).join('\n'));
  };

  const handleImageFile = async (file: File) => {
    setUploadingImage(true);
    try {
      const { url, error } = await uploadFileToStorage(STORAGE_BUCKETS.PROJECT_IMAGES, file);
      if (error || !url) throw error || new Error('Upload failed');
      setEditingProject((prev) => (prev ? { ...prev, image: url } : null));
      showToast('Project thumbnail uploaded!', { type: 'success' });
    } catch (err: any) {
      showToast('Image upload failed', { type: 'error', message: err.message });
    } finally {
      setUploadingImage(false);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => setIsDragging(false);

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file && editingProject) {
      await handleImageFile(file);
    }
  };

  const handleToggleFeatured = async (p: any, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      const updatedFeatured = !p.featured;
      await updateProject(p.id, { featured: updatedFeatured });
      await activityLogService.log('Project Updated', 'Projects', `Toggled featured ${updatedFeatured ? 'ON' : 'OFF'} for ${p.title}`);
      showToast(`Project marked as ${updatedFeatured ? 'Featured' : 'Standard'}`, { type: 'success' });
    } catch (err: any) {
      showToast('Error updating status', { type: 'error', message: err.message });
    }
  };

  const handleMoveOrder = async (index: number, direction: 'up' | 'down') => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= projects.length) return;

    const currentProject = projects[index];
    const targetProject = projects[targetIndex];

    try {
      await updateProject(currentProject.id, { sort_order: targetIndex + 1 });
      await updateProject(targetProject.id, { sort_order: index + 1 });
      showToast('Project order updated', { type: 'success' });
    } catch (err: any) {
      showToast('Error reordering', { type: 'error', message: err.message });
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject || !editingProject.title) {
      showToast('Project title is required', { type: 'error' });
      return;
    }

    setIsSaving(true);
    try {
      const techStack = techStackInput.split(',').map((t) => t.trim()).filter(Boolean);
      const features = featuresInput.split('\n').map((f) => f.trim()).filter(Boolean);
      const architecture = architectureInput.split('\n').map((a) => a.trim()).filter(Boolean);
      const galleryImages = galleryImagesInput.split('\n').map((g) => g.trim()).filter(Boolean);

      const payload: Partial<ProjectRow> = {
        ...editingProject,
        tech_stack: techStack,
        features,
        architecture,
        gallery_images: galleryImages,
      };

      const existing = projects.find((p) => p.id === editingProject.id);
      if (existing) {
        await updateProject(editingProject.id!, payload);
        await activityLogService.log('Project Updated', 'Projects', `Updated details for ${payload.title}`);
      } else {
        await addProject(payload);
        await activityLogService.log('Project Added', 'Projects', `Created new showcase project: ${payload.title}`);
      }

      showToast('Project saved successfully!', { type: 'success' });
      setEditingProject(null);
    } catch (err: any) {
      showToast('Save failed', { type: 'error', message: err.message });
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id: string, title?: string) => {
    if (!confirm(`Are you sure you want to permanently delete "${title || id}"?`)) return;
    try {
      await deleteProject(id);
      await activityLogService.log('Project Deleted', 'Projects', `Removed project: ${title || id}`);
      showToast('Project deleted', { type: 'info' });
      if (editingProject?.id === id) setEditingProject(null);
    } catch (err: any) {
      showToast('Failed to delete project', { type: 'error', message: err.message });
    }
  };

  return (
    <div className="space-y-8 max-w-6xl pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <GlassBadge variant="accent">Engineering Showcase</GlassBadge>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
            Projects Management
          </h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Add, edit, reorder, and configure tech stacks, screenshots, and live links.
          </p>
        </div>

        <GlassButton variant="primary" size="sm" onClick={handleStartCreate} className="self-start sm:self-auto">
          <Plus className="w-4 h-4" />
          <span>Add New Project</span>
        </GlassButton>
      </div>

      {/* Editor + Live Preview */}
      {editingProject && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form onSubmit={handleSave} className="lg:col-span-7 space-y-6">
            <GlassCard className="p-6 space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-[var(--divider-subtle)]">
                <h2 className="font-semibold text-sm text-[var(--text-primary)]">
                  {projects.some((p) => p.id === editingProject.id) ? 'Edit Project' : 'Create New Project'}
                </h2>
                <button
                  type="button"
                  onClick={() => setEditingProject(null)}
                  className="p-1.5 rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                  aria-label="Close editor"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <GlassInput
                  label="Project Title"
                  type="text"
                  value={editingProject.title || ''}
                  onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                  placeholder="Project title"
                />
                <GlassInput
                  label="Category"
                  type="text"
                  value={editingProject.category || ''}
                  onChange={(e) => setEditingProject({ ...editingProject, category: e.target.value })}
                  placeholder="e.g., Full Stack, Web App"
                />
              </div>

              <GlassInput
                label="Tagline / Short Hook"
                type="text"
                value={editingProject.tagline || ''}
                onChange={(e) => setEditingProject({ ...editingProject, tagline: e.target.value })}
                placeholder="Brief one-line project summary"
              />

              <GlassTextarea
                label="Full Description"
                rows={3}
                value={editingProject.description || ''}
                onChange={(e) => setEditingProject({ ...editingProject, description: e.target.value })}
                placeholder="Overview of the engineering challenges solved..."
              />

              {/* Thumbnail Upload */}
              <div>
                <label className="block text-xs font-semibold mb-1.5 text-[var(--text-primary)]">
                  Project Thumbnail Image
                </label>
                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  className={`p-4 rounded-2xl border-2 border-dashed text-center transition-colors ${
                    isDragging
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)]'
                      : 'border-[var(--border-subtle)] bg-[var(--surface-glass-tier-1)]'
                  }`}
                >
                  <div className="flex flex-col items-center justify-center gap-2">
                    <Upload className="w-5 h-5 text-[var(--text-muted)]" />
                    <span className="text-xs font-medium text-[var(--text-secondary)]">
                      Drag and drop thumbnail here, or paste a URL
                    </span>
                    <label className="lg-btn-secondary text-xs py-1.5 px-3 cursor-pointer">
                      <span>{uploadingImage ? 'Uploading...' : 'Browse Image File'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => e.target.files?.[0] && handleImageFile(e.target.files[0])}
                        className="hidden"
                      />
                    </label>
                  </div>
                  <input
                    type="text"
                    value={editingProject.image || ''}
                    onChange={(e) => setEditingProject({ ...editingProject, image: e.target.value })}
                    placeholder="https://... or /projects/project-1.webp"
                    className="lg-input mt-3 text-xs"
                  />
                </div>
              </div>

              <GlassInput
                label="Tech Stack (comma-separated)"
                type="text"
                value={techStackInput}
                onChange={(e) => setTechStackInput(e.target.value)}
                placeholder="React, TypeScript, Tailwind CSS, PostgreSQL"
              />

              <GlassTextarea
                label="Key Features (one per line)"
                rows={3}
                value={featuresInput}
                onChange={(e) => setFeaturesInput(e.target.value)}
                className="font-mono text-xs"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <GlassTextarea
                  label="Architecture Highlights (one per line)"
                  rows={3}
                  value={architectureInput}
                  onChange={(e) => setArchitectureInput(e.target.value)}
                  className="font-mono text-xs"
                />
                <GlassTextarea
                  label="Gallery URLs (one per line)"
                  rows={3}
                  value={galleryImagesInput}
                  onChange={(e) => setGalleryImagesInput(e.target.value)}
                  className="font-mono text-xs"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <GlassInput
                  label="GitHub Repository URL"
                  type="text"
                  value={editingProject.github_url || ''}
                  onChange={(e) => setEditingProject({ ...editingProject, github_url: e.target.value })}
                  placeholder="https://github.com/..."
                />
                <GlassInput
                  label="Live Production URL"
                  type="text"
                  value={editingProject.live_url || ''}
                  onChange={(e) => setEditingProject({ ...editingProject, live_url: e.target.value })}
                  placeholder="https://..."
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-[var(--divider-subtle)]">
                <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-[var(--text-primary)]">
                  <input
                    type="checkbox"
                    checked={editingProject.featured || false}
                    onChange={(e) => setEditingProject({ ...editingProject, featured: e.target.checked })}
                    className="w-4 h-4 rounded accent-[var(--accent-primary)]"
                  />
                  <Star className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                  <span>Featured Project</span>
                </label>

                <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                  <span className="font-medium">Sort Order:</span>
                  <input
                    type="number"
                    value={editingProject.sort_order || 0}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, sort_order: parseInt(e.target.value, 10) || 0 })
                    }
                    className="lg-input w-20 py-1.5 px-2.5 text-xs lg-tabular"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-[var(--divider-subtle)]">
                <GlassButton type="button" variant="secondary" size="sm" onClick={() => setEditingProject(null)}>
                  Cancel
                </GlassButton>
                <GlassButton type="submit" variant="primary" size="sm" disabled={isSaving}>
                  {isSaving ? 'Saving...' : 'Save & Publish Project'}
                </GlassButton>
              </div>
            </GlassCard>
          </form>

          {/* Live Preview */}
          <div className="lg:col-span-5 space-y-3 lg:sticky lg:top-24">
            <div className="flex items-center justify-between">
              <span className="lg-eyebrow inline-flex items-center gap-1.5">
                <Eye className="w-3.5 h-3.5" />
                Live Preview
              </span>
              <span className="text-[11px] font-mono text-[var(--text-muted)]">Interactive</span>
            </div>

            <GlassCard className="overflow-hidden">
              <div className="h-44 relative bg-[var(--bg-secondary)] overflow-hidden">
                <img
                  src={editingProject.image || '/projects/project-1.webp'}
                  alt={editingProject.title || 'Project'}
                  className="w-full h-full object-cover"
                />
                {editingProject.featured && (
                  <div className="absolute top-3 left-3">
                    <GlassBadge variant="accent">Featured</GlassBadge>
                  </div>
                )}
                <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-mono bg-black/65 backdrop-blur-md text-white border border-white/15">
                  {editingProject.category || 'Full Stack'}
                </div>
              </div>

              <div className="p-5 space-y-3">
                <h3 className="font-bold text-base text-[var(--text-primary)]">
                  {editingProject.title || 'Project Title'}
                </h3>
                <p className="text-xs text-[var(--text-secondary)] line-clamp-2">
                  {editingProject.tagline || 'Project tagline overview...'}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {techStackInput
                    .split(',')
                    .map((t) => t.trim())
                    .filter(Boolean)
                    .slice(0, 4)
                    .map((tech, i) => (
                      <GlassBadge key={i} variant="default">
                        {tech}
                      </GlassBadge>
                    ))}
                </div>

                <div className="pt-3 border-t border-[var(--divider-subtle)] flex items-center justify-between text-xs">
                  <span className="font-semibold text-[var(--status-success)]">
                    {editingProject.status || 'Live'}
                  </span>
                  <div className="flex items-center gap-2 text-[var(--text-muted)]">
                    {editingProject.github_url && <Github className="w-4 h-4" />}
                    {editingProject.live_url && <ExternalLink className="w-4 h-4" />}
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      )}

      {/* Projects Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between text-xs text-[var(--text-muted)] font-medium">
          <span className="lg-tabular">{projects.length} projects configured</span>
          <span>Order &amp; status controls</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projects.map((project, idx) => (
            <GlassCard key={project.id} className="p-5 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-12 h-12 rounded-xl overflow-hidden border border-[var(--border-subtle)] shrink-0 bg-[var(--bg-secondary)]">
                      <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-bold text-sm text-[var(--text-primary)] truncate">{project.title}</h3>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-[11px] font-mono text-[var(--text-muted)]">{project.category}</span>
                        {project.featured && <GlassBadge variant="accent">Featured</GlassBadge>}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={() => handleMoveOrder(idx, 'up')}
                      disabled={idx === 0}
                      className="p-1.5 rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] disabled:opacity-30 cursor-pointer"
                      title="Move Up"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleMoveOrder(idx, 'down')}
                      disabled={idx === projects.length - 1}
                      className="p-1.5 rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] disabled:opacity-30 cursor-pointer"
                      title="Move Down"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <p className="text-xs text-[var(--text-secondary)] line-clamp-2">
                  {project.tagline || project.description}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {(project.techStack || project.tech_stack || []).slice(0, 4).map((tech: string, i: number) => (
                    <GlassBadge key={i} variant="default">
                      {tech}
                    </GlassBadge>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-[var(--divider-subtle)] flex items-center justify-between">
                <button
                  onClick={(e) => handleToggleFeatured(project, e)}
                  className={`text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
                    project.featured ? 'text-[var(--accent-primary)]' : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <Star className={`w-3.5 h-3.5 ${project.featured ? 'fill-current' : ''}`} />
                  <span>{project.featured ? 'Featured' : 'Mark Featured'}</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleStartEdit(project)}
                    className="p-1.5 rounded-xl border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-glass-tier-1)] cursor-pointer"
                    title="Edit project"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDelete(project.id, project.title)}
                    className="p-1.5 rounded-xl border border-[var(--border-subtle)] text-[var(--status-danger)] hover:opacity-80 cursor-pointer"
                    title="Delete project"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
};
