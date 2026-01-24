import { useEffect, useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { supabase } from '../../services/supabase'
import { Users, FileText, TrendingUp, DollarSign } from 'lucide-react'

const Dashboard = () => {
  // 🧪 DEBUG LOG - Component mounted
  console.log('📊 Dashboard: Component mounted/rendering')
  
  const { profile, company, roles, loading: authLoading, user } = useAuth()

  // 🧪 DEBUG LOG (TEMPORARY - Remove after testing)
  console.log('Dashboard render:', { 
    authLoading, 
    user: user?.id, 
    profile: profile?.id, 
    company: company?.id,
    roles 
  })
  const [stats, setStats] = useState({
    totalLeads: 0,
    newLeads: 0,
    teamMembers: 0,
    conversionRate: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Load dashboard data even without company
    loadDashboardData()
  }, [company, profile])

  const loadDashboardData = async () => {
    try {
      setLoading(true)

      // If no company, show empty stats
      if (!company?.id) {
        setStats({
          totalLeads: 0,
          newLeads: 0,
          teamMembers: 0,
          conversionRate: 0,
        })
        setLoading(false)
        return
      }

      // Load leads stats
      const { data: leadsData, error: leadsError } = await supabase
        .from('leads')
        .select('id, status, created_at')
        .eq('company_id', company.id)

      if (leadsError) throw leadsError

      const totalLeads = leadsData?.length || 0
      const newLeads = leadsData?.filter(
        (lead) => new Date(lead.created_at) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
      ).length || 0

      // Load team members (if admin)
      let teamMembers = 0
      if (roles.includes('super_admin') || roles.includes('admin')) {
        const { data: teamData, error: teamError } = await supabase
          .from('profiles')
          .select('id')
          .eq('company_id', company.id)
          .eq('is_active', true)

        if (!teamError) {
          teamMembers = teamData?.length || 0
        }
      }

      // Calculate conversion rate (simplified)
      const convertedLeads = leadsData?.filter((lead) => lead.status === 'converted').length || 0
      const conversionRate = totalLeads > 0 ? ((convertedLeads / totalLeads) * 100).toFixed(1) : 0

      setStats({
        totalLeads,
        newLeads,
        teamMembers,
        conversionRate: parseFloat(conversionRate),
      })
    } catch (error) {
      console.error('Error loading dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  const statCards = [
    {
      title: 'Total Leads',
      value: stats.totalLeads,
      icon: FileText,
      color: 'blue',
      change: `+${stats.newLeads} this week`,
    },
    {
      title: 'New Leads',
      value: stats.newLeads,
      icon: TrendingUp,
      color: 'green',
      change: 'Last 7 days',
    },
    {
      title: 'Team Members',
      value: stats.teamMembers,
      icon: Users,
      color: 'purple',
      change: 'Active users',
    },
    {
      title: 'Conversion Rate',
      value: `${stats.conversionRate}%`,
      icon: DollarSign,
      color: 'orange',
      change: 'Overall',
    },
  ]

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div>
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Welcome back, {profile?.full_name || 'User'}!
        </h1>
        <p className="text-gray-600">
          Here's what's happening with your {company?.name || 'company'} today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((stat, index) => {
          const Icon = stat.icon
          const colorClasses = {
            blue: 'bg-blue-50 text-blue-600',
            green: 'bg-green-50 text-green-600',
            purple: 'bg-purple-50 text-purple-600',
            orange: 'bg-orange-50 text-orange-600',
          }

          return (
            <div key={index} className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-xs text-gray-500 mt-1">{stat.change}</p>
                </div>
                <div className={`p-3 rounded-lg ${colorClasses[stat.color]}`}>
                  <Icon className="w-6 h-6" />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Recent Activity / Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Leads */}
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Leads</h2>
          <div className="space-y-3">
            <p className="text-sm text-gray-500 text-center py-4">
              No recent leads. Start by adding your first lead!
            </p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="space-y-2">
            <a
              href="/leads"
              className="block p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <span className="font-medium text-gray-900">View All Leads</span>
            </a>
            {roles.includes('super_admin') || roles.includes('admin') ? (
              <a
                href="/team"
                className="block p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <span className="font-medium text-gray-900">Manage Team</span>
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
