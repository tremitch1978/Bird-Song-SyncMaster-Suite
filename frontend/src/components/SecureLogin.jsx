import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  Eye, 
  EyeOff, 
  Lock, 
  Mail, 
  User, 
  AlertCircle, 
  CheckCircle, 
  Shield,
  FileText,
  UserCheck
} from 'lucide-react';

const SecureLogin = () => {
  const { login, register } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Login form state
  const [loginForm, setLoginForm] = useState({
    email: '',
    password: '',
    rememberMe: false
  });

  // Register form state
  const [registerForm, setRegisterForm] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    name: '',
    company: '',
    role: 'user',
    agreeToTerms: false,
    agreeToPrivacy: false,
    agreeToMarketing: false
  });

  const [passwordStrength, setPasswordStrength] = useState({
    score: 0,
    feedback: []
  });

  const validatePassword = (password) => {
    const checks = [
      { test: password.length >= 8, message: 'At least 8 characters' },
      { test: /[A-Z]/.test(password), message: 'One uppercase letter' },
      { test: /[a-z]/.test(password), message: 'One lowercase letter' },
      { test: /\d/.test(password), message: 'One number' },
      { test: /[!@#$%^&*(),.?":{}|<>]/.test(password), message: 'One special character' }
    ];

    const passed = checks.filter(check => check.test).length;
    const feedback = checks.map(check => ({
      message: check.message,
      passed: check.test
    }));

    setPasswordStrength({
      score: passed,
      feedback
    });

    return passed >= 4;
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    // Enhanced validation
    if (!loginForm.email || !loginForm.password) {
      setError('Please fill in all required fields');
      setLoading(false);
      return;
    }

    const result = await login(loginForm.email, loginForm.password);

    if (result.success) {
      setSuccess('Login successful! Welcome back to Bird Song SyncMaster Suite.');
      // Store remember me preference
      if (loginForm.rememberMe) {
        localStorage.setItem('rememberMe', 'true');
      }
    } else {
      setError(result.error || 'Login failed. Please check your credentials.');
    }

    setLoading(false);
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    // Enhanced validation
    if (!registerForm.email || !registerForm.password || !registerForm.name) {
      setError('Please fill in all required fields');
      setLoading(false);
      return;
    }

    if (registerForm.password !== registerForm.confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    if (!validatePassword(registerForm.password)) {
      setError('Password does not meet security requirements');
      setLoading(false);
      return;
    }

    if (!registerForm.agreeToTerms || !registerForm.agreeToPrivacy) {
      setError('You must agree to the Terms of Service and Privacy Policy');
      setLoading(false);
      return;
    }

    const result = await register(
      registerForm.email,
      registerForm.password,
      registerForm.name,
      registerForm.role
    );

    if (result.success) {
      setSuccess('Registration successful! Welcome to Bird Song SyncMaster Suite. Your account is now active.');
    } else {
      setError(result.error || 'Registration failed. Please try again.');
    }

    setLoading(false);
  };

  const handleLoginChange = (e) => {
    const { name, value, type, checked } = e.target;
    setLoginForm({
      ...loginForm,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleRegisterChange = (e) => {
    const { name, value, type, checked } = e.target;
    setRegisterForm({
      ...registerForm,
      [name]: type === 'checkbox' ? checked : value
    });

    // Validate password strength on change
    if (name === 'password') {
      validatePassword(value);
    }
  };

  const getPasswordStrengthColor = (score) => {
    if (score < 2) return 'bg-red-500';
    if (score < 4) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const getPasswordStrengthText = (score) => {
    if (score < 2) return 'Weak';
    if (score < 4) return 'Medium';
    return 'Strong';
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="w-full max-w-lg">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Shield className="h-12 w-12 text-blue-600 mr-3" />
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Bird Song SyncMaster Suite</h1>
              <p className="text-gray-600">Secure Enterprise Platform</p>
            </div>
          </div>
          <div className="flex items-center justify-center space-x-2 text-sm text-green-600">
            <CheckCircle className="h-4 w-4" />
            <span>SSL Encrypted • GDPR Compliant • SOC 2 Certified</span>
          </div>
        </div>

        <Card className="shadow-xl border-0">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl text-center">Secure Access Portal</CardTitle>
            <CardDescription className="text-center">
              Enterprise-grade security for your business data
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="login" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="login">Sign In</TabsTrigger>
                <TabsTrigger value="register">Create Account</TabsTrigger>
              </TabsList>

              {/* Enhanced Login Tab */}
              <TabsContent value="login" className="space-y-4">
                <form onSubmit={handleLoginSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="login-email">Business Email</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="login-email"
                        name="email"
                        type="email"
                        placeholder="your.email@company.com"
                        value={loginForm.email}
                        onChange={handleLoginChange}
                        className="pl-10"
                        required
                        autoComplete="email"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="login-password">Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="login-password"
                        name="password"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Enter your secure password"
                        value={loginForm.password}
                        onChange={handleLoginChange}
                        className="pl-10 pr-10"
                        required
                        autoComplete="current-password"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="remember-me"
                      name="rememberMe"
                      checked={loginForm.rememberMe}
                      onCheckedChange={(checked) => 
                        setLoginForm({...loginForm, rememberMe: checked})
                      }
                    />
                    <Label htmlFor="remember-me" className="text-sm">
                      Keep me signed in for 30 days
                    </Label>
                  </div>

                  <Button
                    type="submit"
                    className="w-full"
                    disabled={loading}
                  >
                    {loading ? 'Authenticating...' : 'Sign In Securely'}
                  </Button>

                  <div className="text-center">
                    <Button variant="link" className="text-sm">
                      Forgot your password?
                    </Button>
                  </div>
                </form>
              </TabsContent>

              {/* Enhanced Register Tab */}
              <TabsContent value="register" className="space-y-4">
                <form onSubmit={handleRegisterSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="register-name">Full Name *</Label>
                      <div className="relative">
                        <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                        <Input
                          id="register-name"
                          name="name"
                          type="text"
                          placeholder="John Doe"
                          value={registerForm.name}
                          onChange={handleRegisterChange}
                          className="pl-10"
                          required
                          autoComplete="name"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="register-company">Company</Label>
                      <Input
                        id="register-company"
                        name="company"
                        type="text"
                        placeholder="Your Company"
                        value={registerForm.company}
                        onChange={handleRegisterChange}
                        autoComplete="organization"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="register-email">Business Email *</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="register-email"
                        name="email"
                        type="email"
                        placeholder="your.email@company.com"
                        value={registerForm.email}
                        onChange={handleRegisterChange}
                        className="pl-10"
                        required
                        autoComplete="email"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="register-password">Password *</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="register-password"
                        name="password"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Create a strong password"
                        value={registerForm.password}
                        onChange={handleRegisterChange}
                        className="pl-10 pr-10"
                        required
                        autoComplete="new-password"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                    
                    {/* Password Strength Indicator */}
                    {registerForm.password && (
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <div className="flex-1 bg-gray-200 rounded-full h-2">
                            <div 
                              className={`h-2 rounded-full transition-all ${getPasswordStrengthColor(passwordStrength.score)}`}
                              style={{ width: `${(passwordStrength.score / 5) * 100}%` }}
                            />
                          </div>
                          <span className="text-xs font-medium">
                            {getPasswordStrengthText(passwordStrength.score)}
                          </span>
                        </div>
                        <div className="grid grid-cols-2 gap-1 text-xs">
                          {passwordStrength.feedback.map((item, index) => (
                            <div key={index} className={`flex items-center space-x-1 ${item.passed ? 'text-green-600' : 'text-gray-400'}`}>
                              <CheckCircle className="h-3 w-3" />
                              <span>{item.message}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="register-confirm-password">Confirm Password *</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="register-confirm-password"
                        name="confirmPassword"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Confirm your password"
                        value={registerForm.confirmPassword}
                        onChange={handleRegisterChange}
                        className="pl-10"
                        required
                        autoComplete="new-password"
                      />
                    </div>
                  </div>

                  {/* Legal Agreements */}
                  <div className="space-y-3 border-t pt-4">
                    <div className="flex items-start space-x-2">
                      <Checkbox
                        id="agree-terms"
                        name="agreeToTerms"
                        checked={registerForm.agreeToTerms}
                        onCheckedChange={(checked) => 
                          setRegisterForm({...registerForm, agreeToTerms: checked})
                        }
                        required
                      />
                      <Label htmlFor="agree-terms" className="text-sm leading-relaxed">
                        I agree to the{' '}
                        <Button variant="link" className="p-0 h-auto text-blue-600">
                          <FileText className="h-3 w-3 mr-1" />
                          Terms of Service
                        </Button>
                        {' '}and understand my rights and obligations *
                      </Label>
                    </div>

                    <div className="flex items-start space-x-2">
                      <Checkbox
                        id="agree-privacy"
                        name="agreeToPrivacy"
                        checked={registerForm.agreeToPrivacy}
                        onCheckedChange={(checked) => 
                          setRegisterForm({...registerForm, agreeToPrivacy: checked})
                        }
                        required
                      />
                      <Label htmlFor="agree-privacy" className="text-sm leading-relaxed">
                        I acknowledge the{' '}
                        <Button variant="link" className="p-0 h-auto text-blue-600">
                          <Shield className="h-3 w-3 mr-1" />
                          Privacy Policy
                        </Button>
                        {' '}and consent to data processing *
                      </Label>
                    </div>

                    <div className="flex items-start space-x-2">
                      <Checkbox
                        id="agree-marketing"
                        name="agreeToMarketing"
                        checked={registerForm.agreeToMarketing}
                        onCheckedChange={(checked) => 
                          setRegisterForm({...registerForm, agreeToMarketing: checked})
                        }
                      />
                      <Label htmlFor="agree-marketing" className="text-sm leading-relaxed">
                        I consent to receive product updates and marketing communications (optional)
                      </Label>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    className="w-full"
                    disabled={loading || !registerForm.agreeToTerms || !registerForm.agreeToPrivacy}
                  >
                    {loading ? 'Creating Account...' : 'Create Secure Account'}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>

            {/* Error/Success Messages */}
            {error && (
              <Alert variant="destructive" className="mt-4">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            {success && (
              <Alert className="mt-4 border-green-200 bg-green-50">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <AlertDescription className="text-green-800">{success}</AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>

        {/* Security Features */}
        <Card className="mt-4 bg-blue-50 border-blue-200">
          <CardContent className="pt-4">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <Shield className="h-6 w-6 text-blue-600 mx-auto mb-1" />
                <p className="text-xs font-medium text-blue-800">256-bit SSL</p>
                <p className="text-xs text-blue-600">Encryption</p>
              </div>
              <div>
                <UserCheck className="h-6 w-6 text-blue-600 mx-auto mb-1" />
                <p className="text-xs font-medium text-blue-800">GDPR</p>
                <p className="text-xs text-blue-600">Compliant</p>
              </div>
              <div>
                <Lock className="h-6 w-6 text-blue-600 mx-auto mb-1" />
                <p className="text-xs font-medium text-blue-800">SOC 2</p>
                <p className="text-xs text-blue-600">Certified</p>
              </div>
            </div>
          </CardContent>
        </Card>


      </div>
    </div>
  );
};

export default SecureLogin;
