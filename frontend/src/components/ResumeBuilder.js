import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../App';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { toast } from 'sonner';
import { 
  ArrowLeft, 
  Save, 
  Download, 
  Eye, 
  Plus, 
  Trash2,
  GripVertical,
  User,
  Briefcase,
  GraduationCap,
  Code,
  Award,
  Globe
} from 'lucide-react';

import ResumePreview from './ResumePreview';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const ResumeBuilder = () => {
  const { resumeId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [activeTab, setActiveTab] = useState('personal');

  useEffect(() => {
    if (resumeId) {
      fetchResume();
    }
  }, [resumeId]);

  const fetchResume = async () => {
    try {
      const response = await axios.get(`${API}/resumes/${resumeId}`);
      setResume(response.data);
    } catch (error) {
      toast.error('Failed to load resume');
      console.error('Error fetching resume:', error);
    } finally {
      setLoading(false);
    }
  };

  const saveResume = async () => {
    setSaving(true);
    try {
      await axios.put(`${API}/resumes/${resumeId}`, resume);
      toast.success('Resume saved successfully!');
    } catch (error) {
      toast.error('Failed to save resume');
      console.error('Error saving resume:', error);
    } finally {
      setSaving(false);
    }
  };

  const updateResume = (field, value) => {
    setResume(prev => ({
      ...prev,
      [field]: value,
      updated_at: new Date().toISOString()
    }));
  };

  const updatePersonalInfo = (field, value) => {
    setResume(prev => ({
      ...prev,
      personal_info: {
        ...prev.personal_info,
        [field]: value
      }
    }));
  };

  const addWorkExperience = () => {
    const newExp = {
      id: Date.now().toString(),
      company: '',
      position: '',
      location: '',
      start_date: '',
      end_date: '',
      is_current: false,
      description: ''
    };
    
    setResume(prev => ({
      ...prev,
      work_experience: [...prev.work_experience, newExp]
    }));
  };

  const updateWorkExperience = (index, field, value) => {
    setResume(prev => ({
      ...prev,
      work_experience: prev.work_experience.map((exp, i) => 
        i === index ? { ...exp, [field]: value } : exp
      )
    }));
  };

  const removeWorkExperience = (index) => {
    setResume(prev => ({
      ...prev,
      work_experience: prev.work_experience.filter((_, i) => i !== index)
    }));
  };

  const addEducation = () => {
    const newEdu = {
      id: Date.now().toString(),
      institution: '',
      degree: '',
      field: '',
      start_date: '',
      end_date: '',
      gpa: '',
      description: ''
    };
    
    setResume(prev => ({
      ...prev,
      education: [...prev.education, newEdu]
    }));
  };

  const updateEducation = (index, field, value) => {
    setResume(prev => ({
      ...prev,
      education: prev.education.map((edu, i) => 
        i === index ? { ...edu, [field]: value } : edu
      )
    }));
  };

  const removeEducation = (index) => {
    setResume(prev => ({
      ...prev,
      education: prev.education.filter((_, i) => i !== index)
    }));
  };

  const addSkill = () => {
    const newSkill = {
      id: Date.now().toString(),
      name: '',
      level: 'Intermediate'
    };
    
    setResume(prev => ({
      ...prev,
      skills: [...prev.skills, newSkill]
    }));
  };

  const updateSkill = (index, field, value) => {
    setResume(prev => ({
      ...prev,
      skills: prev.skills.map((skill, i) => 
        i === index ? { ...skill, [field]: value } : skill
      )
    }));
  };

  const removeSkill = (index) => {
    setResume(prev => ({
      ...prev,
      skills: prev.skills.filter((_, i) => i !== index)
    }));
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!resume) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Resume not found</h2>
          <Button onClick={() => navigate('/dashboard')}>
            Back to Dashboard
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/30">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Button
                onClick={() => navigate('/dashboard')}
                variant="ghost"
                size="sm"
                className="mr-4"
                data-testid="back-to-dashboard"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
              <Input
                value={resume.title}
                onChange={(e) => updateResume('title', e.target.value)}
                className="text-lg font-semibold border-0 bg-transparent focus:ring-0 px-0"
                placeholder="Resume Title"
                data-testid="resume-title-input"
              />
              <Badge variant="secondary" className="ml-3 capitalize">
                {resume.template}
              </Badge>
            </div>
            
            <div className="flex items-center space-x-3">
              <Button
                onClick={() => setShowPreview(!showPreview)}
                variant="outline"
                size="sm"
                data-testid="toggle-preview"
              >
                <Eye className="h-4 w-4 mr-2" />
                {showPreview ? 'Edit' : 'Preview'}
              </Button>
              <Button
                onClick={saveResume}
                disabled={saving}
                size="sm"
                className="bg-blue-600 hover:bg-blue-700"
                data-testid="save-resume"
              >
                <Save className="h-4 w-4 mr-2" />
                {saving ? 'Saving...' : 'Save'}
              </Button>
              <Button
                size="sm"
                variant="outline"
                data-testid="download-resume"
              >
                <Download className="h-4 w-4 mr-2" />
                Download
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Editor Panel */}
          <div className={`${showPreview ? 'hidden lg:block' : ''}`}>
            <Card className="p-6 bg-white/80 backdrop-blur-sm">
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="grid w-full grid-cols-4 mb-6">
                  <TabsTrigger value="personal" className="flex items-center">
                    <User className="h-4 w-4 mr-1" />
                    Personal
                  </TabsTrigger>
                  <TabsTrigger value="experience" className="flex items-center">
                    <Briefcase className="h-4 w-4 mr-1" />
                    Work
                  </TabsTrigger>
                  <TabsTrigger value="education" className="flex items-center">
                    <GraduationCap className="h-4 w-4 mr-1" />
                    Education
                  </TabsTrigger>
                  <TabsTrigger value="skills" className="flex items-center">
                    <Code className="h-4 w-4 mr-1" />
                    Skills
                  </TabsTrigger>
                </TabsList>

                {/* Personal Information Tab */}
                <TabsContent value="personal" className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="fullName">Full Name</Label>
                      <Input
                        id="fullName"
                        value={resume.personal_info.full_name}
                        onChange={(e) => updatePersonalInfo('full_name', e.target.value)}
                        placeholder="John Doe"
                        data-testid="full-name-input"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={resume.personal_info.email}
                        onChange={(e) => updatePersonalInfo('email', e.target.value)}
                        placeholder="john@example.com"
                        data-testid="email-input"
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone</Label>
                      <Input
                        id="phone"
                        value={resume.personal_info.phone}
                        onChange={(e) => updatePersonalInfo('phone', e.target.value)}
                        placeholder="+1 (555) 123-4567"
                        data-testid="phone-input"
                      />
                    </div>
                    <div>
                      <Label htmlFor="website">Website</Label>
                      <Input
                        id="website"
                        value={resume.personal_info.website}
                        onChange={(e) => updatePersonalInfo('website', e.target.value)}
                        placeholder="https://yourwebsite.com"
                        data-testid="website-input"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="address">Address</Label>
                    <Input
                      id="address"
                      value={resume.personal_info.address}
                      onChange={(e) => updatePersonalInfo('address', e.target.value)}
                      placeholder="123 Main St, City, State, ZIP"
                      data-testid="address-input"
                    />
                  </div>

                  <div>
                    <Label htmlFor="summary">Professional Summary</Label>
                    <Textarea
                      id="summary"
                      value={resume.professional_summary}
                      onChange={(e) => updateResume('professional_summary', e.target.value)}
                      placeholder="Write a brief professional summary..."
                      rows={4}
                      data-testid="professional-summary-textarea"
                    />
                  </div>
                </TabsContent>

                {/* Work Experience Tab */}
                <TabsContent value="experience" className="space-y-6">
                  <div className="flex justify-between items-center">
                    <h3 className="text-lg font-semibold">Work Experience</h3>
                    <Button
                      onClick={addWorkExperience}
                      size="sm"
                      data-testid="add-work-experience"
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Add Experience
                    </Button>
                  </div>

                  {resume.work_experience.map((exp, index) => (
                    <Card key={exp.id} className="p-4 border border-gray-200">
                      <div className="flex justify-between items-start mb-4">
                        <h4 className="font-medium text-gray-900">Experience #{index + 1}</h4>
                        <Button
                          onClick={() => removeWorkExperience(index)}
                          size="sm"
                          variant="ghost"
                          className="text-red-500 hover:text-red-700"
                          data-testid={`remove-work-experience-${index}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div>
                          <Label>Company</Label>
                          <Input
                            value={exp.company}
                            onChange={(e) => updateWorkExperience(index, 'company', e.target.value)}
                            placeholder="Company Name"
                            data-testid={`work-company-${index}`}
                          />
                        </div>
                        <div>
                          <Label>Position</Label>
                          <Input
                            value={exp.position}
                            onChange={(e) => updateWorkExperience(index, 'position', e.target.value)}
                            placeholder="Job Title"
                            data-testid={`work-position-${index}`}
                          />
                        </div>
                        <div>
                          <Label>Start Date</Label>
                          <Input
                            type="month"
                            value={exp.start_date}
                            onChange={(e) => updateWorkExperience(index, 'start_date', e.target.value)}
                            data-testid={`work-start-date-${index}`}
                          />
                        </div>
                        <div>
                          <Label>End Date</Label>
                          <Input
                            type="month"
                            value={exp.end_date}
                            onChange={(e) => updateWorkExperience(index, 'end_date', e.target.value)}
                            disabled={exp.is_current}
                            data-testid={`work-end-date-${index}`}
                          />
                        </div>
                      </div>
                      
                      <div className="mb-4">
                        <label className="flex items-center">
                          <input
                            type="checkbox"
                            checked={exp.is_current}
                            onChange={(e) => updateWorkExperience(index, 'is_current', e.target.checked)}
                            className="mr-2"
                            data-testid={`work-current-${index}`}
                          />
                          Currently working here
                        </label>
                      </div>

                      <div>
                        <Label>Description</Label>
                        <Textarea
                          value={exp.description}
                          onChange={(e) => updateWorkExperience(index, 'description', e.target.value)}
                          placeholder="Describe your responsibilities and achievements..."
                          rows={3}
                          data-testid={`work-description-${index}`}
                        />
                      </div>
                    </Card>
                  ))}

                  {resume.work_experience.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                      No work experience added yet. Click "Add Experience" to get started.
                    </div>
                  )}
                </TabsContent>

                {/* Education Tab */}
                <TabsContent value="education" className="space-y-6">
                  <div className="flex justify-between items-center">
                    <h3 className="text-lg font-semibold">Education</h3>
                    <Button
                      onClick={addEducation}
                      size="sm"
                      data-testid="add-education"
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Add Education
                    </Button>
                  </div>

                  {resume.education.map((edu, index) => (
                    <Card key={edu.id} className="p-4 border border-gray-200">
                      <div className="flex justify-between items-start mb-4">
                        <h4 className="font-medium text-gray-900">Education #{index + 1}</h4>
                        <Button
                          onClick={() => removeEducation(index)}
                          size="sm"
                          variant="ghost"
                          className="text-red-500 hover:text-red-700"
                          data-testid={`remove-education-${index}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div>
                          <Label>Institution</Label>
                          <Input
                            value={edu.institution}
                            onChange={(e) => updateEducation(index, 'institution', e.target.value)}
                            placeholder="University Name"
                            data-testid={`education-institution-${index}`}
                          />
                        </div>
                        <div>
                          <Label>Degree</Label>
                          <Input
                            value={edu.degree}
                            onChange={(e) => updateEducation(index, 'degree', e.target.value)}
                            placeholder="Bachelor's, Master's, etc."
                            data-testid={`education-degree-${index}`}
                          />
                        </div>
                        <div>
                          <Label>Field of Study</Label>
                          <Input
                            value={edu.field}
                            onChange={(e) => updateEducation(index, 'field', e.target.value)}
                            placeholder="Computer Science, Business, etc."
                            data-testid={`education-field-${index}`}
                          />
                        </div>
                        <div>
                          <Label>GPA (Optional)</Label>
                          <Input
                            value={edu.gpa}
                            onChange={(e) => updateEducation(index, 'gpa', e.target.value)}
                            placeholder="3.8"
                            data-testid={`education-gpa-${index}`}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label>Start Date</Label>
                          <Input
                            type="month"
                            value={edu.start_date}
                            onChange={(e) => updateEducation(index, 'start_date', e.target.value)}
                            data-testid={`education-start-date-${index}`}
                          />
                        </div>
                        <div>
                          <Label>End Date</Label>
                          <Input
                            type="month"
                            value={edu.end_date}
                            onChange={(e) => updateEducation(index, 'end_date', e.target.value)}
                            data-testid={`education-end-date-${index}`}
                          />
                        </div>
                      </div>
                    </Card>
                  ))}

                  {resume.education.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                      No education added yet. Click "Add Education" to get started.
                    </div>
                  )}
                </TabsContent>

                {/* Skills Tab */}
                <TabsContent value="skills" className="space-y-6">
                  <div className="flex justify-between items-center">
                    <h3 className="text-lg font-semibold">Skills</h3>
                    <Button
                      onClick={addSkill}
                      size="sm"
                      data-testid="add-skill"
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Add Skill
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 gap-4">
                    {resume.skills.map((skill, index) => (
                      <div key={skill.id} className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg">
                        <div className="flex-1">
                          <Input
                            value={skill.name}
                            onChange={(e) => updateSkill(index, 'name', e.target.value)}
                            placeholder="e.g., JavaScript, Project Management"
                            data-testid={`skill-name-${index}`}
                          />
                        </div>
                        <div className="w-32">
                          <select
                            value={skill.level}
                            onChange={(e) => updateSkill(index, 'level', e.target.value)}
                            className="w-full p-2 border border-gray-300 rounded-md"
                            data-testid={`skill-level-${index}`}
                          >
                            <option value="Beginner">Beginner</option>
                            <option value="Intermediate">Intermediate</option>
                            <option value="Advanced">Advanced</option>
                            <option value="Expert">Expert</option>
                          </select>
                        </div>
                        <Button
                          onClick={() => removeSkill(index)}
                          size="sm"
                          variant="ghost"
                          className="text-red-500 hover:text-red-700"
                          data-testid={`remove-skill-${index}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>

                  {resume.skills.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                      No skills added yet. Click "Add Skill" to get started.
                    </div>
                  )}
                </TabsContent>
              </Tabs>
            </Card>
          </div>

          {/* Preview Panel */}
          <div className={`${!showPreview ? 'hidden lg:block' : ''}`}>
            <div className="sticky top-24">
              <ResumePreview resume={resume} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeBuilder;