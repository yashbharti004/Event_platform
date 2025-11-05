// Global state
let state = {
    isAuthenticated: false,
    currentRole: 'student',
    activeView: 'Dashboard',
    isSidebarOpen: window.innerWidth > 1024,
    studentData: mockData.student,
    facultyData: mockData.faculty,
    adminData: mockData.admin,
    events: mockData.events,
    topicSuggestions: mockData.topicSuggestions,
    users: mockData.users,
    notifications: mockData.notifications,
    showNotifications: false,
    eventFilter: 'all',
    searchQuery: '',
    selectedEvent: null,
    facultyTab: 'myEvents',
    adminTab: 'events'
};

// Main render function
function render() {
    const appContainer = document.getElementById('app-container');
    if (!state.isAuthenticated) { 
        appContainer.innerHTML = LoginPage(); 
        addLoginListeners(); 
        lucide.createIcons(); 
        return; 
    }
    
    let viewContent = '';
    switch(state.currentRole) {
        case 'student': 
            viewContent = state.activeView === 'Dashboard' ? StudentDashboard() : 
                         state.activeView === 'All Events' ? AllEventsView() : 
                         state.activeView === 'My Events' ? MyEventsView() : 
                         state.activeView === 'Suggest Topics' ? SuggestTopicsView() : 
                         state.activeView === 'Profile' ? StudentProfile() : 
                         StudentDashboard(); 
            break;
        case 'faculty': 
            viewContent = state.activeView === 'Dashboard' ? FacultyDashboard() : 
                         state.activeView === 'Event Management' ? FacultyEventManagement() : 
                         state.activeView === 'Participant Management' ? FacultyParticipantManagement() : 
                         state.activeView === 'Analytics' ? FacultyAnalytics() : 
                         FacultyDashboard(); 
            break;
        case 'admin': 
            viewContent = state.activeView === 'Dashboard' ? AdminDashboard() : 
                         state.activeView === 'Event Management' ? AdminEventManagement() : 
                         state.activeView === 'Topic Suggestions' ? AdminTopicSuggestions() : 
                         state.activeView === 'User Management' ? AdminUserManagement() : 
                         state.activeView === 'Analytics' ? AdminAnalytics() : 
                         AdminDashboard(); 
            break;
    }
    appContainer.innerHTML = AppShell(viewContent);
    addAppListeners();
    lucide.createIcons();
}

// Event listeners
function addLoginListeners() {
    document.getElementById('login-form').addEventListener('submit', (e) => { 
        e.preventDefault(); 
        const role = document.getElementById('login-role-select').value; 
        state.isAuthenticated = true; 
        state.currentRole = role; 
        state.activeView = 'Dashboard'; 
        render(); 
    });
}

function addAppListeners() {
    document.getElementById('logout-button')?.addEventListener('click', () => { 
        state.isAuthenticated = false; 
        render(); 
    });
    
    document.getElementById('role-switcher')?.addEventListener('change', (e) => { 
        state.currentRole = e.target.value; 
        state.activeView = 'Dashboard'; 
        render(); 
    });
    
    document.querySelectorAll('.nav-button').forEach(button => { 
        button.addEventListener('click', () => { 
            state.activeView = button.dataset.view; 
            if(window.innerWidth < 1024) state.isSidebarOpen = false; 
            render(); 
        }); 
    });
    
    document.getElementById('menu-button')?.addEventListener('click', () => { 
        state.isSidebarOpen = !state.isSidebarOpen; 
        render(); 
    });
    
    document.getElementById('mobile-overlay')?.addEventListener('click', () => { 
        state.isSidebarOpen = false; 
        render(); 
    });
    
    // Notification panel
    document.getElementById('notification-bell')?.addEventListener('click', () => {
        state.showNotifications = !state.showNotifications;
        render();
    });
    
    document.getElementById('mark-all-read')?.addEventListener('click', () => {
        state.notifications.forEach(n => n.read = true);
        state.showNotifications = false;
        render();
    });
    
    // Event category filters
    document.querySelectorAll('.category-filter').forEach(btn => {
        btn.addEventListener('click', (e) => {
            state.eventFilter = e.currentTarget.dataset.category;
            render();
        });
    });
    
    // Event search
    document.getElementById('event-search')?.addEventListener('input', (e) => {
        state.searchQuery = e.target.value;
        render();
    });
    
    // View event details
    document.querySelectorAll('.view-event-details-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const eventId = parseInt(e.currentTarget.dataset.eventId);
            const event = state.events.find(e => e.id === eventId);
            if (event) {
                const modalContainer = document.createElement('div');
                modalContainer.id = 'modal-container';
                modalContainer.innerHTML = EventDetailsModal(event);
                document.body.appendChild(modalContainer);
                lucide.createIcons();
                
                const closeModal = () => document.getElementById('modal-container')?.remove();
                document.getElementById('close-modal-btn').addEventListener('click', closeModal);
                document.getElementById('modal-overlay').addEventListener('click', (event) => {
                    if (event.target.id === 'modal-overlay') closeModal();
                });
                
                // Register for event
                document.querySelector('.register-event-btn')?.addEventListener('click', (e) => {
                    const eventId = parseInt(e.currentTarget.dataset.eventId);
                    const event = state.events.find(e => e.id === eventId);
                    if (event && event.registered < event.capacity) {
                        event.isRegistered = true;
                        event.registered++;
                        showToast(`Successfully registered for ${event.title}!`);
                        closeModal();
                        render();
                    }
                });
                
                // Cancel registration
                document.querySelector('.cancel-registration-btn')?.addEventListener('click', (e) => {
                    const eventId = parseInt(e.currentTarget.dataset.eventId);
                    const event = state.events.find(e => e.id === eventId);
                    if (event) {
                        event.isRegistered = false;
                        event.registered--;
                        showToast(`Registration cancelled for ${event.title}`);
                        closeModal();
                        render();
                    }
                });
                
                // Add to calendar
                document.querySelector('.add-to-calendar-btn')?.addEventListener('click', (e) => {
                    const eventId = parseInt(e.currentTarget.dataset.eventId);
                    const event = state.events.find(e => e.id === eventId);
                    if (event) {
                        downloadICSFile(event);
                    }
                });
            }
        });
    });
    
    // Add to calendar from event cards
    document.querySelectorAll('.add-to-calendar-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const eventId = parseInt(e.currentTarget.dataset.eventId);
            const event = state.events.find(e => e.id === eventId);
            if (event) {
                downloadICSFile(event);
            }
        });
    });
    
    // Submit topic suggestion
    document.getElementById('suggestion-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const newSuggestion = {
            id: state.topicSuggestions.length + 1,
            title: formData.get('title'),
            description: formData.get('description'),
            category: formData.get('category'),
            votes: 1,
            submittedBy: state.studentData.name,
            status: 'under_review',
            submittedOn: new Date().toISOString()
        };
        state.topicSuggestions.unshift(newSuggestion);
        showToast('Your suggestion has been submitted!');
        e.target.reset();
        render();
    });
    
    // Vote for suggestions
    document.querySelectorAll('.vote-suggestion-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const suggestionId = parseInt(e.currentTarget.dataset.suggestionId);
            const suggestion = state.topicSuggestions.find(s => s.id === suggestionId);
            if (suggestion) {
                suggestion.votes++;
                showToast('Thanks for your vote!');
                render();
            }
        });
    });
    
    // Edit profile
    document.getElementById('edit-profile-btn')?.addEventListener('click', () => {
        const profile = state.studentData.profile;
        const formContent = `
            <div class="space-y-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700">Name</label>
                    <input type="text" name="name" class="w-full p-2 border rounded-md" value="${profile.name}">
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700">Headline</label>
                    <input type="text" name="headline" class="w-full p-2 border rounded-md" value="${profile.headline}">
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700">About</label>
                    <textarea name="about" rows="4" class="w-full p-2 border rounded-md">${profile.about}</textarea>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700">Interests (comma-separated)</label>
                    <input type="text" name="interests" class="w-full p-2 border rounded-md" value="${profile.interests.join(', ')}">
                </div>
            </div>
        `;
        FormModal("Edit Profile", formContent, (formData) => { 
            state.studentData.profile.name = formData.get('name'); 
            state.studentData.profile.headline = formData.get('headline'); 
            state.studentData.profile.about = formData.get('about'); 
            state.studentData.profile.interests = formData.get('interests').split(',').map(s => s.trim()); 
            showToast("Profile updated successfully!");
            render(); 
        });
    });
    
    // Faculty tab navigation
    document.querySelectorAll('.faculty-tab-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            state.facultyTab = e.target.dataset.tab;
            render();
        });
    });
    
    // Admin tab navigation
    document.querySelectorAll('.admin-tab-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            state.adminTab = e.target.dataset.tab;
            render();
        });
    });
    
    // Create event functionality (for faculty and admin)
    document.querySelectorAll('#create-event-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const formContent = `
                <div class="space-y-4">
                    <div>
                        <label class="block text-sm font-medium text-gray-700">Event Title</label>
                        <input type="text" name="title" class="w-full p-2 border rounded-md" required>
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700">Description</label>
                        <textarea name="description" rows="3" class="w-full p-2 border rounded-md" required></textarea>
                    </div>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label class="block text-sm font-medium text-gray-700">Category</label>
                            <select name="category" class="w-full p-2 border rounded-md" required>
                                <option value="tech">Technology</option>
                                <option value="cultural">Cultural</option>
                                <option value="sports">Sports</option>
                                <option value="academic">Academic</option>
                                <option value="workshop">Workshop</option>
                            </select>
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-700">Capacity</label>
                            <input type="number" name="capacity" class="w-full p-2 border rounded-md" required>
                        </div>
                    </div>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label class="block text-sm font-medium text-gray-700">Start Date & Time</label>
                            <input type="datetime-local" name="date" class="w-full p-2 border rounded-md" required>
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-700">End Date & Time</label>
                            <input type="datetime-local" name="endDate" class="w-full p-2 border rounded-md" required>
                        </div>
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700">Location</label>
                        <input type="text" name="location" class="w-full p-2 border rounded-md" required>
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700">Organizer</label>
                        <input type="text" name="organizer" class="w-full p-2 border rounded-md" required>
                    </div>
                    ${state.currentRole === 'admin' ? `
                    <div>
                        <label class="block text-sm font-medium text-gray-700">Faculty Coordinator</label>
                        <select name="facultyCoordinator" class="w-full p-2 border rounded-md" required>
                            <option value="Dr. Ramesh Gupta">Dr. Ramesh Gupta</option>
                            <option value="Dr. Sunita Patel">Dr. Sunita Patel</option>
                            <option value="Dr. Anjali Mehta">Dr. Anjali Mehta</option>
                        </select>
                    </div>
                    ` : ''}
                    <div>
                        <label class="block text-sm font-medium text-gray-700">Tags (comma-separated)</label>
                        <input type="text" name="tags" class="w-full p-2 border rounded-md" placeholder="e.g., coding, workshop, competition">
                    </div>
                </div>
            `;
            FormModal("Create New Event", formContent, (formData) => {
                const newEvent = {
                    id: state.events.length + 1,
                    title: formData.get('title'),
                    description: formData.get('description'),
                    category: formData.get('category'),
                    date: formData.get('date'),
                    endDate: formData.get('endDate'),
                    location: formData.get('location'),
                    organizer: formData.get('organizer'),
                    capacity: parseInt(formData.get('capacity')),
                    registered: 0,
                    image: `https://placehold.co/600x400/3B82F6/FFFFFF?text=${encodeURIComponent(formData.get('title'))}`,
                    status: 'upcoming',
                    tags: formData.get('tags') ? formData.get('tags').split(',').map(s => s.trim()) : [],
                    registrationDeadline: new Date(new Date(formData.get('date')).getTime() - 24 * 60 * 60 * 1000).toISOString(),
                    isRegistered: false,
                    reminders: [],
                    facultyCoordinator: state.currentRole === 'admin' ? formData.get('facultyCoordinator') : state.facultyData.name,
                    participants: []
                };
                state.events.unshift(newEvent);
                
                // If faculty created the event, add it to their managed events
                if (state.currentRole === 'faculty') {
                    state.facultyData.managedEvents.push(newEvent.id);
                }
                
                showToast("Event created successfully!");
                render();
            });
        });
    });
    
    // Edit event functionality
    document.querySelectorAll('.edit-event-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const eventId = parseInt(e.currentTarget.dataset.eventId);
            const event = state.events.find(e => e.id === eventId);
            if (event) {
                const formContent = `
                    <div class="space-y-4">
                        <div>
                            <label class="block text-sm font-medium text-gray-700">Event Title</label>
                            <input type="text" name="title" class="w-full p-2 border rounded-md" value="${event.title}" required>
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-700">Description</label>
                            <textarea name="description" rows="3" class="w-full p-2 border rounded-md" required>${event.description}</textarea>
                        </div>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label class="block text-sm font-medium text-gray-700">Category</label>
                                <select name="category" class="w-full p-2 border rounded-md" required>
                                    <option value="tech" ${event.category === 'tech' ? 'selected' : ''}>Technology</option>
                                    <option value="cultural" ${event.category === 'cultural' ? 'selected' : ''}>Cultural</option>
                                    <option value="sports" ${event.category === 'sports' ? 'selected' : ''}>Sports</option>
                                    <option value="academic" ${event.category === 'academic' ? 'selected' : ''}>Academic</option>
                                    <option value="workshop" ${event.category === 'workshop' ? 'selected' : ''}>Workshop</option>
                                </select>
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-gray-700">Capacity</label>
                                <input type="number" name="capacity" class="w-full p-2 border rounded-md" value="${event.capacity}" required>
                            </div>
                        </div>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label class="block text-sm font-medium text-gray-700">Start Date & Time</label>
                                <input type="datetime-local" name="date" class="w-full p-2 border rounded-md" value="${event.date.replace('Z', '')}" required>
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-gray-700">End Date & Time</label>
                                <input type="datetime-local" name="endDate" class="w-full p-2 border rounded-md" value="${event.endDate.replace('Z', '')}" required>
                            </div>
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-700">Location</label>
                            <input type="text" name="location" class="w-full p-2 border rounded-md" value="${event.location}" required>
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-700">Organizer</label>
                            <input type="text" name="organizer" class="w-full p-2 border rounded-md" value="${event.organizer}" required>
                        </div>
                        ${state.currentRole === 'admin' ? `
                        <div>
                            <label class="block text-sm font-medium text-gray-700">Faculty Coordinator</label>
                            <select name="facultyCoordinator" class="w-full p-2 border rounded-md" required>
                                <option value="Dr. Ramesh Gupta" ${event.facultyCoordinator === 'Dr. Ramesh Gupta' ? 'selected' : ''}>Dr. Ramesh Gupta</option>
                                <option value="Dr. Sunita Patel" ${event.facultyCoordinator === 'Dr. Sunita Patel' ? 'selected' : ''}>Dr. Sunita Patel</option>
                                <option value="Dr. Anjali Mehta" ${event.facultyCoordinator === 'Dr. Anjali Mehta' ? 'selected' : ''}>Dr. Anjali Mehta</option>
                            </select>
                        </div>
                        ` : ''}
                        <div>
                            <label class="block text-sm font-medium text-gray-700">Tags (comma-separated)</label>
                            <input type="text" name="tags" class="w-full p-2 border rounded-md" value="${event.tags.join(', ')}" placeholder="e.g., coding, workshop, competition">
                        </div>
                    </div>
                `;
                FormModal("Edit Event", formContent, (formData) => {
                    event.title = formData.get('title');
                    event.description = formData.get('description');
                    event.category = formData.get('category');
                    event.date = formData.get('date');
                    event.endDate = formData.get('endDate');
                    event.location = formData.get('location');
                    event.organizer = formData.get('organizer');
                    event.capacity = parseInt(formData.get('capacity'));
                    event.tags = formData.get('tags') ? formData.get('tags').split(',').map(s => s.trim()) : [];
                    
                    if (state.currentRole === 'admin') {
                        event.facultyCoordinator = formData.get('facultyCoordinator');
                    }
                    
                    showToast("Event updated successfully!");
                    render();
                });
            }
        });
    });
    
    // Delete event functionality
    document.querySelectorAll('.delete-event-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const eventId = parseInt(e.currentTarget.dataset.eventId);
            const event = state.events.find(e => e.id === eventId);
            if (event && confirm(`Are you sure you want to delete "${event.title}"? This action cannot be undone.`)) {
                state.events = state.events.filter(e => e.id !== eventId);
                
                // If faculty, remove from managed events
                if (state.currentRole === 'faculty') {
                    state.facultyData.managedEvents = state.facultyData.managedEvents.filter(id => id !== eventId);
                }
                
                showToast("Event deleted successfully!");
                render();
            }
        });
    });
    
    // Check-in functionality for faculty
    document.querySelectorAll('.check-in-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const eventId = parseInt(e.currentTarget.dataset.eventId);
            const participantId = parseInt(e.currentTarget.dataset.participantId);
            const event = state.events.find(e => e.id === eventId);
            if (event) {
                const participant = event.participants.find(p => p.id === participantId);
                if (participant) {
                    participant.checkIn = new Date().toISOString();
                    showToast(`${participant.name} checked in successfully!`);
                    render();
                }
            }
        });
    });
    
    // Undo check-in functionality for faculty
    document.querySelectorAll('.undo-check-in-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const eventId = parseInt(e.currentTarget.dataset.eventId);
            const participantId = parseInt(e.currentTarget.dataset.participantId);
            const event = state.events.find(e => e.id === eventId);
            if (event) {
                const participant = event.participants.find(p => p.id === participantId);
                if (participant) {
                    participant.checkIn = null;
                    showToast(`Check-in undone for ${participant.name}`);
                    render();
                }
            }
        });
    });
    
    // Suggestion approval/rejection for admin
    document.querySelectorAll('.suggestion-action-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const suggestionId = parseInt(e.currentTarget.dataset.suggestionId);
            const action = e.currentTarget.dataset.action;
            const suggestion = state.topicSuggestions.find(s => s.id === suggestionId);
            
            if (suggestion) {
                if (action === 'approve') {
                    suggestion.status = 'approved';
                    showToast(`Suggestion "${suggestion.title}" has been approved!`);
                } else {
                    // For rejection, we need to ask for a reason
                    const reason = prompt('Please provide a reason for rejecting this suggestion:');
                    if (reason) {
                        suggestion.status = 'rejected';
                        suggestion.rejectionReason = reason;
                        showToast(`Suggestion "${suggestion.title}" has been rejected.`);
                    } else {
                        return; // User cancelled
                    }
                }
                render();
            }
        });
    });
    
    // Create event from suggestion for admin
    document.querySelectorAll('.create-event-from-suggestion-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const suggestionId = parseInt(e.currentTarget.dataset.suggestionId);
            const suggestion = state.topicSuggestions.find(s => s.id === suggestionId);
            
            if (suggestion) {
                // Pre-fill the create event form with suggestion data
                const formContent = `
                    <div class="space-y-4">
                        <div>
                            <label class="block text-sm font-medium text-gray-700">Event Title</label>
                            <input type="text" name="title" class="w-full p-2 border rounded-md" value="${suggestion.title}" required>
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-700">Description</label>
                            <textarea name="description" rows="3" class="w-full p-2 border rounded-md" required>${suggestion.description}</textarea>
                        </div>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label class="block text-sm font-medium text-gray-700">Category</label>
                                <select name="category" class="w-full p-2 border rounded-md" required>
                                    <option value="${suggestion.category}" selected>${suggestion.category.charAt(0).toUpperCase() + suggestion.category.slice(1)}</option>
                                    <option value="tech">Technology</option>
                                    <option value="cultural">Cultural</option>
                                    <option value="sports">Sports</option>
                                    <option value="academic">Academic</option>
                                    <option value="workshop">Workshop</option>
                                </select>
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-gray-700">Capacity</label>
                                <input type="number" name="capacity" class="w-full p-2 border rounded-md" value="100" required>
                            </div>
                        </div>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label class="block text-sm font-medium text-gray-700">Start Date & Time</label>
                                <input type="datetime-local" name="date" class="w-full p-2 border rounded-md" required>
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-gray-700">End Date & Time</label>
                                <input type="datetime-local" name="endDate" class="w-full p-2 border rounded-md" required>
                            </div>
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-700">Location</label>
                            <input type="text" name="location" class="w-full p-2 border rounded-md" required>
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-700">Organizer</label>
                            <input type="text" name="organizer" class="w-full p-2 border rounded-md" value="Based on community suggestion" required>
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-700">Faculty Coordinator</label>
                            <select name="facultyCoordinator" class="w-full p-2 border rounded-md" required>
                                <option value="Dr. Ramesh Gupta">Dr. Ramesh Gupta</option>
                                <option value="Dr. Sunita Patel">Dr. Sunita Patel</option>
                                <option value="Dr. Anjali Mehta">Dr. Anjali Mehta</option>
                            </select>
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-700">Tags (comma-separated)</label>
                            <input type="text" name="tags" class="w-full p-2 border rounded-md" value="${suggestion.category}" placeholder="e.g., coding, workshop, competition">
                        </div>
                    </div>
                `;
                FormModal("Create Event from Suggestion", formContent, (formData) => {
                    const newEvent = {
                        id: state.events.length + 1,
                        title: formData.get('title'),
                        description: formData.get('description'),
                        category: formData.get('category'),
                        date: formData.get('date'),
                        endDate: formData.get('endDate'),
                        location: formData.get('location'),
                        organizer: formData.get('organizer'),
                        capacity: parseInt(formData.get('capacity')),
                        registered: 0,
                        image: `https://placehold.co/600x400/3B82F6/FFFFFF?text=${encodeURIComponent(formData.get('title'))}`,
                        status: 'upcoming',
                        tags: formData.get('tags') ? formData.get('tags').split(',').map(s => s.trim()) : [],
                        registrationDeadline: new Date(new Date(formData.get('date')).getTime() - 24 * 60 * 60 * 1000).toISOString(),
                        isRegistered: false,
                        reminders: [],
                        facultyCoordinator: formData.get('facultyCoordinator'),
                        participants: []
                    };
                    state.events.unshift(newEvent);
                    showToast("Event created from suggestion successfully!");
                    render();
                });
            }
        });
    });
    
    // Add user functionality for admin
    document.getElementById('add-user-btn')?.addEventListener('click', () => {
        const formContent = `
            <div class="space-y-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700">Full Name</label>
                    <input type="text" name="name" class="w-full p-2 border rounded-md" required>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700">Email</label>
                    <input type="email" name="email" class="w-full p-2 border rounded-md" required>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700">Department</label>
                    <input type="text" name="department" class="w-full p-2 border rounded-md" required>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700">Role</label>
                    <select name="role" class="w-full p-2 border rounded-md" required>
                        <option value="student">Student</option>
                        <option value="faculty">Faculty</option>
                        <option value="admin">Administrator</option>
                    </select>
                </div>
            </div>
        `;
        FormModal("Add New User", formContent, (formData) => {
            const newUser = {
                id: state.users.length + 1,
                name: formData.get('name'),
                email: formData.get('email'),
                department: formData.get('department'),
                role: formData.get('role'),
                status: 'active'
            };
            state.users.push(newUser);
            showToast("User added successfully!");
            render();
        });
    });
    
    // Edit user functionality for admin
    document.querySelectorAll('.edit-user-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const userId = parseInt(e.currentTarget.dataset.userId);
            const user = state.users.find(u => u.id === userId);
            if (user) {
                const formContent = `
                    <div class="space-y-4">
                        <div>
                            <label class="block text-sm font-medium text-gray-700">Full Name</label>
                            <input type="text" name="name" class="w-full p-2 border rounded-md" value="${user.name}" required>
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-700">Email</label>
                            <input type="email" name="email" class="w-full p-2 border rounded-md" value="${user.email}" required>
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-700">Department</label>
                            <input type="text" name="department" class="w-full p-2 border rounded-md" value="${user.department}" required>
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-700">Role</label>
                            <select name="role" class="w-full p-2 border rounded-md" required>
                                <option value="student" ${user.role === 'student' ? 'selected' : ''}>Student</option>
                                <option value="faculty" ${user.role === 'faculty' ? 'selected' : ''}>Faculty</option>
                                <option value="admin" ${user.role === 'admin' ? 'selected' : ''}>Administrator</option>
                            </select>
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-700">Status</label>
                            <select name="status" class="w-full p-2 border rounded-md" required>
                                <option value="active" ${user.status === 'active' ? 'selected' : ''}>Active</option>
                                <option value="inactive" ${user.status === 'inactive' ? 'selected' : ''}>Inactive</option>
                            </select>
                        </div>
                    </div>
                `;
                FormModal("Edit User", formContent, (formData) => {
                    user.name = formData.get('name');
                    user.email = formData.get('email');
                    user.department = formData.get('department');
                    user.role = formData.get('role');
                    user.status = formData.get('status');
                    showToast("User updated successfully!");
                    render();
                });
            }
        });
    });
    
    // Deactivate user functionality for admin
    document.querySelectorAll('.deactivate-user-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const userId = parseInt(e.currentTarget.dataset.userId);
            const user = state.users.find(u => u.id === userId);
            if (user && confirm(`Are you sure you want to ${user.status === 'active' ? 'deactivate' : 'activate'} ${user.name}?`)) {
                user.status = user.status === 'active' ? 'inactive' : 'active';
                showToast(`User ${user.name} has been ${user.status === 'active' ? 'activated' : 'deactivated'}!`);
                render();
            }
        });
    });
    
    // CSV download functionality
    document.getElementById('download-analytics-csv')?.addEventListener('click', () => {
        const managedEvents = state.events.filter(e => state.facultyData.managedEvents.includes(e.id));
        const analyticsData = managedEvents.map(event => {
            const checkedIn = event.participants.filter(p => p.checkIn !== null).length;
            const attendanceRate = event.participants.length > 0 ? 
                ((checkedIn / event.participants.length) * 100).toFixed(1) : 0;
            return {
                event: event.title,
                date: formatDate(event.date),
                capacity: event.capacity,
                registered: event.participants.length,
                checked_in: checkedIn,
                attendance_rate: `${attendanceRate}%`
            };
        });
        downloadCSV(analyticsData, 'faculty_analytics');
    });
    
    document.getElementById('download-events-csv')?.addEventListener('click', () => {
        const eventsData = state.events.map(event => {
            const eventStatus = getEventStatus(event);
            return {
                title: event.title,
                category: event.category,
                date: formatDate(event.date),
                location: event.location,
                organizer: event.organizer,
                coordinator: event.facultyCoordinator,
                capacity: event.capacity,
                registered: event.registered,
                status: eventStatus
            };
        });
        downloadCSV(eventsData, 'all_events');
    });
    
    document.getElementById('download-users-csv')?.addEventListener('click', () => {
        const usersData = state.users.map(user => {
            return {
                name: user.name,
                email: user.email,
                department: user.department,
                role: user.role,
                status: user.status
            };
        });
        downloadCSV(usersData, 'all_users');
    });
}

// Initialize the application
render();