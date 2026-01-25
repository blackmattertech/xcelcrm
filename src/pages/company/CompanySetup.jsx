import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { supabase } from '../../services/supabase'
import { Building2, Upload, AlertCircle } from 'lucide-react'

const CompanySetup = () => {
  const { user, refreshUserData, profile, roles } = useAuth()
  const navigate = useNavigate()
  
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    website: '',
    theme_color: '#3b82f6',
  })
  const [logoFile, setLogoFile] = useState(null)
  const [logoPreview, setLogoPreview] = useState(null)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleLogoChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setLogoFile(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setLogoPreview(reader.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const uploadLogo = async (companyId) => {
    if (!logoFile) return null

    const fileExt = logoFile.name.split('.').pop()
    const fileName = `${companyId}-${Date.now()}.${fileExt}`
    const filePath = `company-logos/${fileName}`

    const { error: uploadError } = await supabase.storage
      .from('company-assets')
      .upload(filePath, logoFile)

    if (uploadError) {
      throw uploadError
    }

    const { data } = supabase.storage
      .from('company-assets')
      .getPublicUrl(filePath)

    return data.publicUrl
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      // Create company
      const { data: companyData, error: companyError } = await supabase
        .from('companies')
        .insert({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          address: formData.address,
          website: formData.website,
          theme_color: formData.theme_color,
        })
        .select()
        .single()

      if (companyError) throw companyError

      // Upload logo if provided
      let logoUrl = null
      if (logoFile) {
        try {
          logoUrl = await uploadLogo(companyData.id)
          await supabase
            .from('companies')
            .update({ logo_url: logoUrl })
            .eq('id', companyData.id)
        } catch (uploadErr) {
          console.error('Logo upload error:', uploadErr)
          // Continue without logo
        }
      }

      // Update user profile with company_id
      const { error: profileError } = await supabase
        .from('profiles')
        .update({ company_id: companyData.id })
        .eq('id', user.id)

      if (profileError) throw profileError

      // Refresh user data
      await refreshUserData()

      // Redirect to dashboard
      navigate('/dashboard')
    } catch (err) {
      setError(err.message || 'Failed to create company')
      setLoading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      <div className="mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Company Setup</h1>
        <p className="text-sm sm:text-base text-gray-600">
          Set up your company profile to get started
        </p>
      </div>

      <div className="card">
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-center gap-2">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <span className="text-sm">{error}</span>
            </div>
          )}

          {/* Company Name */}
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
              Company Name *
            </label>
            <input
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleInputChange}
              required
              className="input-field"
              placeholder="Acme Inc."
            />
          </div>

          {/* Logo Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Company Logo
            </label>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              {logoPreview ? (
                <img
                  src={logoPreview}
                  alt="Logo preview"
                  className="w-20 h-20 object-cover rounded-lg border border-gray-300"
                />
              ) : (
                <div className="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center">
                  <Building2 className="w-8 h-8 text-gray-400" />
                </div>
              )}
              <label className="btn-secondary cursor-pointer inline-flex items-center gap-2">
                <Upload className="w-4 h-4" />
                Upload Logo
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleLogoChange}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {/* Theme Color */}
          <div>
            <label htmlFor="theme_color" className="block text-sm font-medium text-gray-700 mb-2">
              Theme Color
            </label>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <input
                id="theme_color"
                name="theme_color"
                type="color"
                value={formData.theme_color}
                onChange={handleInputChange}
                className="w-20 h-10 rounded border border-gray-300 cursor-pointer"
              />
              <input
                type="text"
                value={formData.theme_color}
                onChange={(e) => setFormData((prev) => ({ ...prev, theme_color: e.target.value }))}
                className="input-field flex-1"
                placeholder="#3b82f6"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleInputChange}
              className="input-field"
              placeholder="contact@company.com"
            />
          </div>

          {/* Phone */}
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
              Phone
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleInputChange}
              className="input-field"
              placeholder="+1 (555) 123-4567"
            />
          </div>

          {/* Address */}
          <div>
            <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-2">
              Address
            </label>
            <textarea
              id="address"
              name="address"
              value={formData.address}
              onChange={handleInputChange}
              rows={3}
              className="input-field"
              placeholder="123 Main St, City, State, ZIP"
            />
          </div>

          {/* Website */}
          <div>
            <label htmlFor="website" className="block text-sm font-medium text-gray-700 mb-2">
              Website
            </label>
            <input
              id="website"
              name="website"
              type="url"
              value={formData.website}
              onChange={handleInputChange}
              className="input-field"
              placeholder="https://www.company.com"
            />
          </div>

          {/* Submit Button */}
          <div className="flex flex-col sm:flex-row justify-end gap-3 sm:gap-4 pt-4">
            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full sm:w-auto px-6 sm:px-8 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Creating...' : 'Create Company'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CompanySetup
