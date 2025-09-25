import React from 'react';
import { Document, Page, Text, View, StyleSheet, Font, PDFDownloadLink } from '@react-pdf/renderer';
import { Button } from './ui/button';
import { Download } from 'lucide-react';

// Register fonts for better PDF rendering (using TTF instead of WOFF2 for better compatibility)
Font.register({
  family: 'Inter',
  src: 'https://fonts.gstatic.com/s/inter/v12/UcC73FwrK3iLTeHuS_fvQtMwCp50KnMa1ZL7.ttf',
});

// PDF Styles for different templates
const createStyles = (template) => {
  const baseStyles = {
    page: {
      flexDirection: 'column',
      backgroundColor: '#ffffff',
      padding: 50,
      fontFamily: 'Inter',
      fontSize: 10,
      lineHeight: 1.4,
    },
    section: {
      marginBottom: 15,
    },
    header: {
      marginBottom: 20,
    },
    name: {
      fontSize: 24,
      fontWeight: 'bold',
      marginBottom: 5,
      color: '#1a1a1a',
    },
    contactInfo: {
      fontSize: 9,
      color: '#666666',
      marginBottom: 3,
    },
    sectionTitle: {
      fontSize: 14,
      fontWeight: 'bold',
      marginBottom: 8,
      paddingBottom: 3,
      borderBottom: '1px solid #e5e5e5',
      color: '#1a1a1a',
    },
    jobTitle: {
      fontSize: 11,
      fontWeight: 'bold',
      color: '#1a1a1a',
    },
    company: {
      fontSize: 10,
      color: '#333333',
      marginBottom: 2,
    },
    dates: {
      fontSize: 9,
      color: '#666666',
      marginBottom: 5,
    },
    description: {
      fontSize: 10,
      color: '#444444',
      marginBottom: 10,
      lineHeight: 1.3,
    },
    summary: {
      fontSize: 10,
      color: '#444444',
      lineHeight: 1.4,
      marginBottom: 15,
    },
  };

  // Template-specific modifications
  switch (template) {
    case 'modern':
      return StyleSheet.create({
        ...baseStyles,
        name: {
          ...baseStyles.name,
          color: '#2563eb',
        },
        sectionTitle: {
          ...baseStyles.sectionTitle,
          color: '#2563eb',
          borderBottom: '2px solid #2563eb',
        },
      });
    
    case 'creative':
      return StyleSheet.create({
        ...baseStyles,
        name: {
          ...baseStyles.name,
          color: '#7c3aed',
        },
        sectionTitle: {
          ...baseStyles.sectionTitle,
          color: '#7c3aed',
          borderBottom: '2px solid #7c3aed',
        },
      });
    
    default: // classic
      return StyleSheet.create(baseStyles);
  }
};

// PDF Document Component
const ResumePDF = ({ resume }) => {
  const styles = createStyles(resume.template);

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header Section */}
        <View style={styles.header}>
          <Text style={styles.name}>{resume.personal_info.full_name || 'Your Name'}</Text>
          {resume.personal_info.email && (
            <Text style={styles.contactInfo}>{resume.personal_info.email}</Text>
          )}
          {resume.personal_info.phone && (
            <Text style={styles.contactInfo}>{resume.personal_info.phone}</Text>
          )}
          {resume.personal_info.address && (
            <Text style={styles.contactInfo}>{resume.personal_info.address}</Text>
          )}
          {resume.personal_info.website && (
            <Text style={styles.contactInfo}>{resume.personal_info.website}</Text>
          )}
        </View>

        {/* Professional Summary */}
        {resume.professional_summary && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Professional Summary</Text>
            <Text style={styles.summary}>{resume.professional_summary}</Text>
          </View>
        )}

        {/* Work Experience */}
        {resume.work_experience && resume.work_experience.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Work Experience</Text>
            {resume.work_experience.map((exp, index) => (
              <View key={index} style={{ marginBottom: 12 }}>
                <Text style={styles.jobTitle}>{exp.position}</Text>
                <Text style={styles.company}>{exp.company} {exp.location && `• ${exp.location}`}</Text>
                <Text style={styles.dates}>
                  {exp.start_date} - {exp.is_current ? 'Present' : exp.end_date}
                </Text>
                {exp.description && (
                  <Text style={styles.description}>{exp.description}</Text>
                )}
              </View>
            ))}
          </View>
        )}

        {/* Education */}
        {resume.education && resume.education.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Education</Text>
            {resume.education.map((edu, index) => (
              <View key={index} style={{ marginBottom: 10 }}>
                <Text style={styles.jobTitle}>{edu.degree} {edu.field && `in ${edu.field}`}</Text>
                <Text style={styles.company}>{edu.institution}</Text>
                <Text style={styles.dates}>
                  {edu.start_date} - {edu.end_date}
                  {edu.gpa && ` • GPA: ${edu.gpa}`}
                </Text>
              </View>
            ))}
          </View>
        )}

        {/* Skills */}
        {resume.skills && resume.skills.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Skills</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
              {resume.skills.map((skill, index) => (
                <Text key={index} style={{ ...styles.description, marginRight: 15, marginBottom: 5 }}>
                  {skill.name} ({skill.level})
                </Text>
              ))}
            </View>
          </View>
        )}
      </Page>
    </Document>
  );
};

// HTML Preview Component
const ResumePreview = ({ resume }) => {
  const getTemplateClass = (template) => {
    switch (template) {
      case 'modern':
        return 'template-modern border-l-4 border-blue-600';
      case 'creative':
        return 'template-creative border-l-4 border-purple-600';
      default:
        return 'template-classic border-l-4 border-gray-600';
    }
  };

  const getSectionTitleClass = (template) => {
    switch (template) {
      case 'modern':
        return 'text-blue-600 border-blue-600';
      case 'creative':
        return 'text-purple-600 border-purple-600';
      default:
        return 'text-gray-800 border-gray-800';
    }
  };

  if (!resume) {
    return (
      <div className="resume-preview">
        <div className="bg-white p-8 rounded-lg shadow-lg">
          <div className="text-center text-gray-500">
            Resume preview will appear here
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Download Button */}
      <div className="flex justify-center">
        <PDFDownloadLink
          document={<ResumePDF resume={resume} />}
          fileName={`${resume.title || 'resume'}.pdf`}
        >
          {({ blob, url, loading, error }) => (
            <Button 
              disabled={loading}
              className="bg-green-600 hover:bg-green-700 text-white"
              data-testid="download-pdf-button"
            >
              <Download className="h-4 w-4 mr-2" />
              {loading ? 'Generating PDF...' : 'Download PDF'}
            </Button>
          )}
        </PDFDownloadLink>
      </div>

      {/* HTML Preview */}
      <div className="resume-preview">
        <div className={`resume-preview-page ${getTemplateClass(resume.template)}`}>
          {/* Header */}
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {resume.personal_info.full_name || 'Your Name'}
            </h1>
            <div className="text-sm text-gray-600 space-y-1">
              {resume.personal_info.email && <div>{resume.personal_info.email}</div>}
              {resume.personal_info.phone && <div>{resume.personal_info.phone}</div>}
              {resume.personal_info.address && <div>{resume.personal_info.address}</div>}
              {resume.personal_info.website && <div>{resume.personal_info.website}</div>}
            </div>
          </div>

          {/* Professional Summary */}
          {resume.professional_summary && (
            <div className="mb-6">
              <h2 className={`text-lg font-bold mb-3 pb-1 border-b-2 ${getSectionTitleClass(resume.template)}`}>
                Professional Summary
              </h2>
              <p className="text-gray-700 leading-relaxed">{resume.professional_summary}</p>
            </div>
          )}

          {/* Work Experience */}
          {resume.work_experience && resume.work_experience.length > 0 && (
            <div className="mb-6">
              <h2 className={`text-lg font-bold mb-3 pb-1 border-b-2 ${getSectionTitleClass(resume.template)}`}>
                Work Experience
              </h2>
              <div className="space-y-4">
                {resume.work_experience.map((exp, index) => (
                  <div key={index}>
                    <div className="mb-1">
                      <h3 className="font-semibold text-gray-900">{exp.position}</h3>
                      <p className="text-gray-700">
                        {exp.company} {exp.location && `• ${exp.location}`}
                      </p>
                      <p className="text-sm text-gray-600">
                        {exp.start_date} - {exp.is_current ? 'Present' : exp.end_date}
                      </p>
                    </div>
                    {exp.description && (
                      <p className="text-gray-700 text-sm leading-relaxed">{exp.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Education */}
          {resume.education && resume.education.length > 0 && (
            <div className="mb-6">
              <h2 className={`text-lg font-bold mb-3 pb-1 border-b-2 ${getSectionTitleClass(resume.template)}`}>
                Education
              </h2>
              <div className="space-y-3">
                {resume.education.map((edu, index) => (
                  <div key={index}>
                    <h3 className="font-semibold text-gray-900">
                      {edu.degree} {edu.field && `in ${edu.field}`}
                    </h3>
                    <p className="text-gray-700">{edu.institution}</p>
                    <p className="text-sm text-gray-600">
                      {edu.start_date} - {edu.end_date}
                      {edu.gpa && ` • GPA: ${edu.gpa}`}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Skills */}
          {resume.skills && resume.skills.length > 0 && (
            <div className="mb-6">
              <h2 className={`text-lg font-bold mb-3 pb-1 border-b-2 ${getSectionTitleClass(resume.template)}`}>
                Skills
              </h2>
              <div className="flex flex-wrap gap-3">
                {resume.skills.map((skill, index) => (
                  <span key={index} className="bg-gray-100 px-3 py-1 rounded-full text-sm">
                    {skill.name} ({skill.level})
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResumePreview;