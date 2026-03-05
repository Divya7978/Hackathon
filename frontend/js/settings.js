function getSettingsPage() {
    return `
        <div class="page active">
            <div class="page-header">
                <h1>Settings</h1>
                <p>Manage project configuration and team</p>
            </div>

            <div class="card">
                <h3 style="margin-bottom: 20px; font-weight: 600;">Project Information</h3>

                <div class="grid grid-2">
                    <div class="form-group">
                        <label>Project Name</label>
                        <input type="text" id="projectName" value="Main Construction Site" placeholder="Enter project name">
                    </div>

                    <div class="form-group">
                        <label>Location</label>
                        <input type="text" id="location" value="Construction Area 1" placeholder="Enter location">
                    </div>

                    <div class="form-group">
                        <label>Safety Threshold (%)</label>
                        <input type="number" id="safetyThreshold" min="0" max="100" value="95">
                    </div>

                    <div class="form-group">
                        <label>Alert Threshold</label>
                        <input type="number" id="alertThreshold" min="0" value="5">
                    </div>
                </div>
            </div>

            <div class="card" style="margin-top: 20px;">
                <h3 style="margin-bottom: 20px; font-weight: 600;">Team Management</h3>

                <div id="teamList" style="space-y: 12px; max-height: 300px; overflow-y: auto; margin-bottom: 20px;"></div>

                <div style="border-top: 1px solid rgba(255,255,255,0.1); padding-top: 20px;">
                    <h4 style="font-weight: 600; margin-bottom: 12px;">Add Team Member</h4>
                    <div class="grid grid-3">
                        <input type="text" id="memberName" placeholder="Name" class="form-control">
                        <input type="text" id="memberRole" placeholder="Role" class="form-control">
                        <input type="email" id="memberEmail" placeholder="Email" class="form-control">
                    </div>
                    <button class="btn btn-primary btn-block" onclick="addTeamMember()" style="margin-top: 12px;">➕ Add Member</button>
                </div>
            </div>

            <button class="btn btn-success btn-block" onclick="saveSettings()" style="margin-top: 20px;">💾 Save Settings</button>
        </div>
    `;
}

function initSettings() {
    displayTeamMembers();
}

function displayTeamMembers() {
    const teamList = document.getElementById('teamList');
    const team = [
        { id: 1, name: 'John Doe', role: 'Site Manager', email: 'john@example.com' },
        { id: 2, name: 'Jane Smith', role: 'Safety Officer', email: 'jane@example.com' }
    ];

    teamList.innerHTML = team.map(member => `
        <div style="display: flex; gap: 12px; padding: 12px; background: rgba(255,255,255,0.02); border-radius: 8px; margin-bottom: 12px;">
            <div style="flex: 1;">
                <p style="font-weight: 500;">${member.name}</p>
                <p style="font-size: 12px; color: #9ca3af;">${member.role} • ${member.email}</p>
            </div>
            <button class="btn btn-danger" onclick="removeTeamMember(${member.id})">🗑️</button>
        </div>
    `).join('');
}

function addTeamMember() {
    const name = document.getElementById('memberName').value;
    const role = document.getElementById('memberRole').value;
    const email = document.getElementById('memberEmail').value;

    if (!name || !role || !email) {
        showToast('Please fill all fields', 'error');
        return;
    }

    showToast('Team member added!', 'success');
    document.getElementById('memberName').value = '';
    document.getElementById('memberRole').value = '';
    document.getElementById('memberEmail').value = '';
}

function removeTeamMember(id) {
    showToast('Team member removed!', 'success');
    displayTeamMembers();
}

function saveSettings() {
    showToast('Settings saved successfully!', 'success');
}