import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../App';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { toast } from 'sonner';
import { 
  PlusCircle, 
  FileText, 
  Calendar, 
  MoreVertical, 
  Edit3, 
  Trash2, 
  Download,
  User,
  LogOut 
} from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creatingResume, setCreatingResume] = useState(false);

  useEffect(() => {
    fetchResumes();
  }, []);

  const fetchResumes = async () => {
    try {
      const response = await axios.get(`${API}/resumes`);
      setResumes(response.data);
    } catch (error) {
      toast.error('Failed to load resumes');
      console.error('Error fetching resumes:', error);
    } finally {
      setLoading(false);
    }
  };

  const createNewResume = async (template = 'modern') => {
    setCreatingResume(true);
    try {
      const response = await axios.post(`${API}/resumes`, {
        title: `Resume ${resumes.length + 1}`,
        template
      });
      
      toast.success('New resume created!');
      navigate(`/resume/${response.data.id}`);
    } catch (error) {
      toast.error('Failed to create resume');
      console.error('Error creating resume:', error);
    } finally {
      setCreatingResume(false);
    }
  };

  const deleteResume = async (resumeId) => {
    if (window.confirm('Are you sure you want to delete this resume?')) {
      try {
        await axios.delete(`${API}/resumes/${resumeId}`);
        setResumes(resumes.filter(r => r.id !== resumeId));
        toast.success('Resume deleted successfully');
      } catch (error) {
        toast.error('Failed to delete resume');
        console.error('Error deleting resume:', error);
      }
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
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
              <FileText className="h-8 w-8 text-blue-600 mr-3" />
              <h1 className="text-xl font-bold text-gray-900">Resume Builder</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <User className="h-4 w-4 text-gray-500" />
                <span className="text-sm text-gray-700">{user?.full_name}</span>
              </div>
              <Button
                onClick={logout}
                variant="ghost"
                size="sm"
                className="text-gray-500 hover:text-gray-700"
                data-testid="logout-button"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {user?.full_name?.split(' ')[0]}! 👋
          </h2>
          <p className="text-gray-600">
            Manage your resumes and create new ones with our professional templates.
          </p>
        </div>

        {/* Create Resume Section */}
        <div className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="p-6 border-2 border-dashed border-gray-300 hover:border-blue-500 transition-colors cursor-pointer group">
              <Button
                onClick={() => createNewResume('modern')}
                disabled={creatingResume}
                className="w-full h-full min-h-[120px] bg-gradient-to-br from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 border-0"
                data-testid="create-modern-resume"
              >
                <div className="text-center">
                  <PlusCircle className="h-8 w-8 mx-auto mb-2" />
                  <div className="font-semibold">Modern Template</div>
                  <div className="text-xs opacity-90">Clean & Professional</div>
                </div>
              </Button>
            </Card>

            <Card className="p-6 border-2 border-dashed border-gray-300 hover:border-emerald-500 transition-colors cursor-pointer group">
              <Button
                onClick={() => createNewResume('classic')}
                disabled={creatingResume}
                className="w-full h-full min-h-[120px] bg-gradient-to-br from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 border-0"
                data-testid="create-classic-resume"
              >
                <div className="text-center">
                  <PlusCircle className="h-8 w-8 mx-auto mb-2" />
                  <div className="font-semibold">Classic Template</div>
                  <div className="text-xs opacity-90">Traditional & Elegant</div>
                </div>
              </Button>
            </Card>

            <Card className="p-6 border-2 border-dashed border-gray-300 hover:border-purple-500 transition-colors cursor-pointer group">
              <Button
                onClick={() => createNewResume('creative')}
                disabled={creatingResume}
                className="w-full h-full min-h-[120px] bg-gradient-to-br from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 border-0"
                data-testid="create-creative-resume"
              >
                <div className="text-center">
                  <PlusCircle className="h-8 w-8 mx-auto mb-2" />
                  <div className="font-semibold">Creative Template</div>
                  <div className="text-xs opacity-90">Bold & Innovative</div>
                </div>
              </Button>
            </Card>
          </div>
        </div>

        {/* Existing Resumes */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-gray-900">
              Your Resumes ({resumes.length})
            </h3>
          </div>

          {resumes.length === 0 ? (
            <Card className="p-12 text-center bg-white/60 backdrop-blur-sm">
              <FileText className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-600 mb-2">
                No resumes yet
              </h3>
              <p className="text-gray-500 mb-6">
                Create your first resume using one of our professional templates above.
              </p>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {resumes.map((resume) => (
                <Card 
                  key={resume.id} 
                  className="p-6 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-all duration-200 group"
                  data-testid={`resume-card-${resume.id}`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 mb-1 truncate">
                        {resume.title}
                      </h4>
                      <div className="flex items-center space-x-2">
                        <Badge 
                          variant="secondary" 
                          className="text-xs capitalize"
                        >
                          {resume.template}
                        </Badge>
                        <div className="flex items-center text-xs text-gray-500">
                          <Calendar className="h-3 w-3 mr-1" />
                          {formatDate(resume.updated_at)}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Link to={`/resume/${resume.id}`}>
                      <Button 
                        className="w-full bg-gray-900 hover:bg-gray-800 text-white"
                        data-testid={`edit-resume-${resume.id}`}
                      >
                        <Edit3 className="h-4 w-4 mr-2" />
                        Edit Resume
                      </Button>
                    </Link>
                    
                    <div className="flex space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 text-gray-600 hover:text-gray-800"
                        data-testid={`download-resume-${resume.id}`}
                      >
                        <Download className="h-4 w-4 mr-1" />
                        Download
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => deleteResume(resume.id)}
                        className="text-red-600 hover:text-red-800 hover:border-red-300"
                        data-testid={`delete-resume-${resume.id}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;