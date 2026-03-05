import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Save, Plus, Trash2 } from 'lucide-react'
import toast from 'react-hot-toast'

function Settings() {
  const [settings, setSettings] = useState({
    projectName: 'Main Construction Site',
    location: 'Construction Area 1',
    safetyThreshold: 95,
    alertThreshold: 5,
    team: [
      { id: 1, name: 'John Doe', role: 'Site Manager', email: 'john@example.com' },
      { id: 2, name: 'Jane Smith', role: 'Safety Officer', email: 'jane@example.com' }
    ]
  })
  const [newTeamMember, setNewTeamMember] = useState({ name: '', role: '', email: '' })
  const [saving, setSaving] = useState(false)

  const handleSaveSettings = async () => {
    setSaving(true)
    setTimeout(() => {
      setSaving(false)
      toast.success('Settings saved successfully!')
    }, 1000)
  }

  const handleAddTeamMember = () => {
    if (!newTeamMember.name || !newTeamMember.role || !newTeamMember.email) {
      toast.error('Please fill all fields')
      return
    }

    setSettings({
      ...settings,
      team: [
        ...settings.team,
        { id: Date.now(), ...newTeamMember }
      ]
    })
    setNewTeamMember({ name: '', role: '', email: '' })
    toast.success('Team member added!')
  }

  const handleRemoveTeamMember = (id) => {
    setSettings({
      ...settings,
      team: settings.team.filter(member => member.id !== id)
    })
    toast.success('Team member removed!')
  }

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-4xl font-bold mb-2">Settings</h1>
        <p className="text-gray-400">Manage project configuration and team</p>
      </motion.div>

      {/* Project Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-effect rounded-xl p-6 border border-slate-700 space-y-4"
      >
        <h3 className="text-lg font-semibold">Project Information</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Project Name</label>
            <input
              type="text"
              value={settings.projectName}
              onChange={(e) => setSettings({ ...settings, projectName: e.target.value })}
              className="w-full px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg focus:outline-none focus:border-blue-500"
              placeholder="Enter project name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Location</label>
            <input
              type="text"
              value={settings.location}
              onChange={(e) => setSettings({ ...settings, location: e.target.value })}
              className="w-full px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg focus:outline-none focus:border-blue-500"
              placeholder="Enter location"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Safety Threshold (%)</label>
            <input
              type="number"
              min="0"
              max="100"
              value={settings.safetyThreshold}
              onChange={(e) => setSettings({ ...settings, safetyThreshold: parseInt(e.target.value) })}
              className="w-full px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Alert Threshold</label>
            <input
              type="number"
              min="0"
              value={settings.alertThreshold}
              onChange={(e) => setSettings({ ...settings, alertThreshold: parseInt(e.target.value) })}
              className="w-full px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>
      </motion.div>

      {/* Team Management */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-effect rounded-xl p-6 border border-slate-700 space-y-4"
      >
        <h3 className="text-lg font-semibold">Team Management</h3>

        <div className="space-y-3 max-h-64 overflow-y-auto">
          {settings.team.map((member) => (
            <div key={member.id} className="flex items-center justify-between bg-slate-800 p-4 rounded-lg">
              <div>
                <p className="font-medium">{member.name}</p>
                <p className="text-sm text-gray-400">{member.role} • {member.email}</p>
              </div>
              <button
                onClick={() => handleRemoveTeamMember(member.id)}
                className="p-2 hover:bg-red-600 rounded-lg transition-colors"
              >
                <Trash2 size={20} className="text-red-400" />
              </button>
            </div>
          ))}
        </div>

        <div className="border-t border-slate-600 pt-4 space-y-3">
          <h4 className="font-medium">Add Team Member</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <input
              type="text"
              placeholder="Name"
              value={newTeamMember.name}
              onChange={(e) => setNewTeamMember({ ...newTeamMember, name: e.target.value })}
              className="px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg focus:outline-none focus:border-blue-500"
            />
            <input
              type="text"
              placeholder="Role"
              value={newTeamMember.role}
              onChange={(e) => setNewTeamMember({ ...newTeamMember, role: e.target.value })}
              className="px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg focus:outline-none focus:border-blue-500"
            />
            <input
              type="email"
              placeholder="Email"
              value={newTeamMember.email}
              onChange={(e) => setNewTeamMember({ ...newTeamMember, email: e.target.value })}
              className="px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg focus:outline-none focus:border-blue-500"
            />
          </div>
          <button
            onClick={handleAddTeamMember}
            className="w-full bg-blue-600 hover:bg-blue-700 py-2 rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors"
          >
            <Plus size={20} />
            Add Member
          </button>
        </div>
      </motion.div>

      {/* Save Button */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        onClick={handleSaveSettings}
        disabled={saving}
        className={`w-full py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all ${
          saving
            ? 'bg-gray-600 text-gray-300 cursor-not-allowed'
            : 'bg-gradient-to-r from-green-600 to-emerald-600 hover:shadow-lg hover:shadow-green-500/50'
        }`}
      >
        <Save size={20} />
        {saving ? 'Saving...' : 'Save Settings'}
      </motion.button>
    </div>
  )
}

export default Settings