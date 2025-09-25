#!/usr/bin/env python3

import requests
import sys
import json
from datetime import datetime

class ResumeBuilderAPITester:
    def __init__(self, base_url="https://resumebuilder-7.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.token = None
        self.user_id = None
        self.tests_run = 0
        self.tests_passed = 0
        self.test_results = []

    def log_test(self, name, success, details=""):
        """Log test result"""
        self.tests_run += 1
        if success:
            self.tests_passed += 1
            print(f"✅ {name} - PASSED")
        else:
            print(f"❌ {name} - FAILED: {details}")
        
        self.test_results.append({
            "test": name,
            "success": success,
            "details": details
        })

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None):
        """Run a single API test"""
        url = f"{self.api_url}/{endpoint}"
        test_headers = {'Content-Type': 'application/json'}
        
        if self.token:
            test_headers['Authorization'] = f'Bearer {self.token}'
        
        if headers:
            test_headers.update(headers)

        try:
            if method == 'GET':
                response = requests.get(url, headers=test_headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=test_headers, timeout=10)
            elif method == 'PUT':
                response = requests.put(url, json=data, headers=test_headers, timeout=10)
            elif method == 'DELETE':
                response = requests.delete(url, headers=test_headers, timeout=10)

            success = response.status_code == expected_status
            
            if success:
                self.log_test(name, True)
                try:
                    return True, response.json()
                except:
                    return True, {}
            else:
                error_msg = f"Expected {expected_status}, got {response.status_code}"
                try:
                    error_detail = response.json().get('detail', '')
                    if error_detail:
                        error_msg += f" - {error_detail}"
                except:
                    error_msg += f" - {response.text[:100]}"
                
                self.log_test(name, False, error_msg)
                return False, {}

        except Exception as e:
            self.log_test(name, False, f"Request failed: {str(e)}")
            return False, {}

    def test_health_check(self):
        """Test API health check"""
        return self.run_test("API Health Check", "GET", "", 200)

    def test_signup(self):
        """Test user signup"""
        timestamp = datetime.now().strftime('%H%M%S')
        signup_data = {
            "email": f"test_user_{timestamp}@example.com",
            "password": "TestPass123!",
            "full_name": f"Test User {timestamp}"
        }
        
        success, response = self.run_test("User Signup", "POST", "auth/signup", 200, signup_data)
        
        if success and 'access_token' in response:
            self.token = response['access_token']
            return True, signup_data
        return False, {}

    def test_login(self, email, password):
        """Test user login"""
        login_data = {
            "email": email,
            "password": password
        }
        
        success, response = self.run_test("User Login", "POST", "auth/login", 200, login_data)
        
        if success and 'access_token' in response:
            self.token = response['access_token']
            return True
        return False

    def test_get_user_info(self):
        """Test getting current user info"""
        success, response = self.run_test("Get User Info", "GET", "auth/me", 200)
        
        if success and 'id' in response:
            self.user_id = response['id']
            return True
        return False

    def test_create_resume(self, template="modern"):
        """Test creating a new resume"""
        resume_data = {
            "title": f"Test Resume {datetime.now().strftime('%H%M%S')}",
            "template": template
        }
        
        success, response = self.run_test(f"Create Resume ({template})", "POST", "resumes", 200, resume_data)
        
        if success and 'id' in response:
            return True, response['id']
        return False, None

    def test_get_resumes(self):
        """Test getting user's resumes"""
        success, response = self.run_test("Get Resumes List", "GET", "resumes", 200)
        
        if success and isinstance(response, list):
            return True, response
        return False, []

    def test_get_resume(self, resume_id):
        """Test getting a specific resume"""
        success, response = self.run_test("Get Specific Resume", "GET", f"resumes/{resume_id}", 200)
        
        if success and 'id' in response:
            return True, response
        return False, {}

    def test_update_resume(self, resume_id):
        """Test updating a resume"""
        update_data = {
            "title": "Updated Resume Title",
            "professional_summary": "Updated professional summary for testing",
            "personal_info": {
                "full_name": "John Doe Updated",
                "email": "john.updated@example.com",
                "phone": "+1 (555) 123-4567",
                "address": "123 Updated St, City, State 12345"
            },
            "work_experience": [
                {
                    "id": "work_1",
                    "company": "Test Company",
                    "position": "Software Engineer",
                    "location": "Remote",
                    "start_date": "2023-01",
                    "end_date": "2024-01",
                    "is_current": False,
                    "description": "Developed and maintained web applications"
                }
            ],
            "education": [
                {
                    "id": "edu_1",
                    "institution": "Test University",
                    "degree": "Bachelor's",
                    "field": "Computer Science",
                    "start_date": "2019-09",
                    "end_date": "2023-05",
                    "gpa": "3.8"
                }
            ],
            "skills": [
                {
                    "id": "skill_1",
                    "name": "JavaScript",
                    "level": "Advanced"
                },
                {
                    "id": "skill_2",
                    "name": "Python",
                    "level": "Expert"
                }
            ]
        }
        
        success, response = self.run_test("Update Resume", "PUT", f"resumes/{resume_id}", 200, update_data)
        
        if success:
            # Verify the update worked
            get_success, updated_resume = self.test_get_resume(resume_id)
            if get_success:
                # Check if key fields were updated
                title_updated = updated_resume.get('title') == update_data['title']
                summary_updated = updated_resume.get('professional_summary') == update_data['professional_summary']
                
                if title_updated and summary_updated:
                    self.log_test("Resume Update Verification", True)
                    return True
                else:
                    self.log_test("Resume Update Verification", False, "Updated data not reflected")
            
        return False

    def test_delete_resume(self, resume_id):
        """Test deleting a resume"""
        success, response = self.run_test("Delete Resume", "DELETE", f"resumes/{resume_id}", 200)
        
        if success:
            # Verify deletion by trying to get the resume (should fail)
            get_success, _ = self.run_test("Verify Resume Deletion", "GET", f"resumes/{resume_id}", 404)
            return get_success
        
        return False

    def test_unauthorized_access(self):
        """Test accessing protected endpoints without token"""
        # Temporarily remove token
        original_token = self.token
        self.token = None
        
        # Test accessing protected endpoints
        self.run_test("Unauthorized - Get User Info", "GET", "auth/me", 401)
        self.run_test("Unauthorized - Get Resumes", "GET", "resumes", 401)
        self.run_test("Unauthorized - Create Resume", "POST", "resumes", 401, {"title": "Test"})
        
        # Restore token
        self.token = original_token

    def run_comprehensive_test(self):
        """Run all tests in sequence"""
        print("🚀 Starting Resume Builder API Tests...")
        print(f"📍 Testing API at: {self.api_url}")
        print("=" * 60)

        # 1. Health Check
        self.test_health_check()

        # 2. Authentication Tests
        signup_success, signup_data = self.test_signup()
        if not signup_success:
            print("❌ Signup failed - stopping tests")
            return False

        # Test login with the same credentials
        login_success = self.test_login(signup_data['email'], signup_data['password'])
        if not login_success:
            print("❌ Login failed - stopping tests")
            return False

        # Get user info
        if not self.test_get_user_info():
            print("❌ Get user info failed - stopping tests")
            return False

        # 3. Resume CRUD Tests
        # Create resumes with different templates
        resume_ids = []
        for template in ['modern', 'classic', 'creative']:
            create_success, resume_id = self.test_create_resume(template)
            if create_success:
                resume_ids.append(resume_id)

        if not resume_ids:
            print("❌ No resumes created - stopping tests")
            return False

        # Get resumes list
        list_success, resumes_list = self.test_get_resumes()
        if list_success:
            expected_count = len(resume_ids)
            actual_count = len(resumes_list)
            if actual_count >= expected_count:
                self.log_test("Resume List Count Verification", True)
            else:
                self.log_test("Resume List Count Verification", False, 
                            f"Expected at least {expected_count}, got {actual_count}")

        # Test getting specific resume
        test_resume_id = resume_ids[0]
        get_success, resume_data = self.test_get_resume(test_resume_id)

        # Test updating resume
        if get_success:
            self.test_update_resume(test_resume_id)

        # Test unauthorized access
        self.test_unauthorized_access()

        # Test deleting resume (use last created resume)
        if len(resume_ids) > 1:
            self.test_delete_resume(resume_ids[-1])

        # 4. Print Results
        print("\n" + "=" * 60)
        print("📊 TEST RESULTS SUMMARY")
        print("=" * 60)
        print(f"Total Tests: {self.tests_run}")
        print(f"Passed: {self.tests_passed}")
        print(f"Failed: {self.tests_run - self.tests_passed}")
        print(f"Success Rate: {(self.tests_passed/self.tests_run)*100:.1f}%")

        if self.tests_passed == self.tests_run:
            print("\n🎉 All tests passed! API is working correctly.")
            return True
        else:
            print(f"\n⚠️  {self.tests_run - self.tests_passed} test(s) failed. Check the details above.")
            
            # Print failed tests
            failed_tests = [t for t in self.test_results if not t['success']]
            if failed_tests:
                print("\n❌ Failed Tests:")
                for test in failed_tests:
                    print(f"   • {test['test']}: {test['details']}")
            
            return False

def main():
    """Main test runner"""
    tester = ResumeBuilderAPITester()
    
    try:
        success = tester.run_comprehensive_test()
        return 0 if success else 1
    except KeyboardInterrupt:
        print("\n\n⏹️  Tests interrupted by user")
        return 1
    except Exception as e:
        print(f"\n\n💥 Unexpected error: {str(e)}")
        return 1

if __name__ == "__main__":
    sys.exit(main())