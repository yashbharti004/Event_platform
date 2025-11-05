// Admin Dashboard View
const AdminDashboard = () => {
    const totalEvents = state.events.length;
    const totalUsers = state.users.length;
    const pendingSuggestions = state.topicSuggestions.filter(s => s.status === 'under_review').length;
    const upcomingEvents = state.events.filter(e => getEventStatus(e) === 'upcoming').length;
    
    return `<div class="space-y-8 animate-fade-in">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div class="bg-white p-6 rounded-2xl shadow-sm border smooth-transition card-hover">
                <div class="flex items-center">
                    <div class="p-3 rounded-lg bg-blue-100 text-blue-600"><i data-lucide="calendar"></i></div>
                    <div class="ml-4">
                        <p class="text-2xl font-bold text-gray-800">${totalEvents}</p>
                        <p class="text-sm font-medium text-gray-500">Total Events</p>
                    </div>
                </div>
            </div>
            <div class="bg-white p-6 rounded-2xl shadow-sm border smooth-transition card-hover">
                <div class="flex items-center">
                    <div class="p-3 rounded-lg bg-green-100 text-green-600"><i data-lucide="users"></i></div>
                    <div class="ml-4">
                        <p class="text-2xl font-bold text-gray-800">${totalUsers}</p>
                        <p class="text-sm font-medium text-gray-500">Total Users</p>
                    </div>
                </div>
            </div>
            <div class="bg-white p-6 rounded-2xl shadow-sm border smooth-transition card-hover">
                <div class="flex items-center">
                    <div class="p-3 rounded-lg bg-purple-100 text-purple-600"><i data-lucide="lightbulb"></i></div>
                    <div class="ml-4">
                        <p class="text-2xl font-bold text-gray-800">${pendingSuggestions}</p>
                        <p class="text-sm font-medium text-gray-500">Pending Suggestions</p>
                    </div>
                </div>
            </div>
            <div class="bg-white p-6 rounded-2xl shadow-sm border smooth-transition card-hover">
                <div class="flex items-center">
                    <div class="p-3 rounded-lg bg-yellow-100 text-yellow-600"><i data-lucide="clock"></i></div>
                    <div class="ml-4">
                        <p class="text-2xl font-bold text-gray-800">${upcomingEvents}</p>
                        <p class="text-sm font-medium text-gray-500">Upcoming Events</p>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div class="bg-white p-6 rounded-2xl shadow-sm border">
                <h2 class="text-xl font-semibold text-gray-800 mb-4">Quick Actions</h2>
                <div class="space-y-4">
                    <button id="create-event-btn" class="w-full flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 smooth-transition">
                        <div class="flex items-center">
                            <div class="p-2 rounded-lg bg-indigo-100 text-indigo-600 mr-3">
                                <i data-lucide="plus-circle"></i>
                            </div>
                            <div class="text-left">
                                <p class="font-semibold text-gray-800">Create New Event</p>
                                <p class="text-sm text-gray-500">Set up a new college event</p>
                            </div>
                        </div>
                        <i data-lucide="chevron-right" class="text-gray-400"></i>
                    </button>
                    
                    <button data-view="Event Management" class="nav-button w-full flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 smooth-transition">
                        <div class="flex items-center">
                            <div class="p-2 rounded-lg bg-green-100 text-green-600 mr-3">
                                <i data-lucide="calendar"></i>
                            </div>
                            <div class="text-left">
                                <p class="font-semibold text-gray-800">Manage Events</p>
                                <p class="text-sm text-gray-500">View and edit all events</p>
                            </div>
                        </div>
                        <i data-lucide="chevron-right" class="text-gray-400"></i>
                    </button>
                    
                    <button data-view="Topic Suggestions" class="nav-button w-full flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 smooth-transition">
                        <div class="flex items-center">
                            <div class="p-2 rounded-lg bg-blue-100 text-blue-600 mr-3">
                                <i data-lucide="lightbulb"></i>
                            </div>
                            <div class="text-left">
                                <p class="font-semibold text-gray-800">Review Suggestions</p>
                                <p class="text-sm text-gray-500">Approve or reject topic ideas</p>
                            </div>
                        </div>
                        <i data-lucide="chevron-right" class="text-gray-400"></i>
                    </button>
                    
                    <button data-view="User Management" class="nav-button w-full flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 smooth-transition">
                        <div class="flex items-center">
                            <div class="p-2 rounded-lg bg-purple-100 text-purple-600 mr-3">
                                <i data-lucide="users"></i>
                            </div>
                            <div class="text-left">
                                <p class="font-semibold text-gray-800">User Management</p>
                                <p class="text-sm text-gray-500">Manage platform users</p>
                            </div>
                        </div>
                        <i data-lucide="chevron-right" class="text-gray-400"></i>
                    </button>
                </div>
            </div>
            
            <div class="bg-white p-6 rounded-2xl shadow-sm border">
                <h2 class="text-xl font-semibold text-gray-800 mb-4">Recent Activity</h2>
                <div class="space-y-4">
                    <div class="flex items-center justify-between p-3 border rounded-lg">
                        <div class="flex items-center space-x-3">
                            <div class="flex-shrink-0 w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                                <i data-lucide="calendar" class="text-blue-600"></i>
                            </div>
                            <div>
                                <p class="font-semibold text-gray-800">New Event Created</p>
                                <p class="text-xs text-gray-500">Tech Fest by Computer Science Department</p>
                            </div>
                        </div>
                        <span class="text-xs text-gray-400">2 hours ago</span>
                    </div>
                    
                    <div class="flex items-center justify-between p-3 border rounded-lg">
                        <div class="flex items-center space-x-3">
                            <div class="flex-shrink-0 w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                                <i data-lucide="user-plus" class="text-green-600"></i>
                            </div>
                            <div>
                                <p class="font-semibold text-gray-800">New User Registered</p>
                                <p class="text-xs text-gray-500">Aarav Sharma joined the platform</p>
                            </div>
                        </div>
                        <span class="text-xs text-gray-400">5 hours ago</span>
                    </div>
                    
                    <div class="flex items-center justify-between p-3 border rounded-lg">
                        <div class="flex items-center space-x-3">
                            <div class="flex-shrink-0 w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                                <i data-lucide="lightbulb" class="text-purple-600"></i>
                            </div>
                            <div>
                                <p class="font-semibold text-gray-800">Topic Suggestion Submitted</p>
                                <p class="text-xs text-gray-500">Blockchain Workshop by Rohan Mehra</p>
                            </div>
                        </div>
                        <span class="text-xs text-gray-400">1 day ago</span>
                    </div>
                </div>
            </div>
        </div>
    </div>`;
};

// Admin Event Management View
const AdminEventManagement = () => {
    const activeTab = state.adminTab || 'events';
    
    const eventsContent = `
        <div class="overflow-x-auto">
            <table class="w-full text-left responsive-table">
                <thead>
                    <tr class="text-sm text-gray-500 border-b">
                        <th class="py-3 px-4 font-medium">Event</th>
                        <th class="py-3 px-4 font-medium">Date</th>
                        <th class="py-3 px-4 font-medium">Organizer</th>
                        <th class="py-3 px-4 font-medium">Coordinator</th>
                        <th class="py-3 px-4 font-medium text-center">Participants</th>
                        <th class="py-3 px-4 font-medium text-center">Status</th>
                        <th class="py-3 px-4 font-medium text-center">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${state.events.map(event => {
                        const eventStatus = getEventStatus(event);
                        return `
                        <tr class="border-b last:border-0 hover:bg-gray-50">
                            <td data-label="Event" class="py-4 px-4">
                                <div>
                                    <p class="font-semibold text-gray-800">${event.title}</p>
                                    <p class="text-sm text-gray-500">${event.category.charAt(0).toUpperCase() + event.category.slice(1)}</p>
                                </div>
                            </td>
                            <td data-label="Date" class="py-4 px-4">${formatDate(event.date)}</td>
                            <td data-label="Organizer" class="py-4 px-4">${event.organizer}</td>
                            <td data-label="Coordinator" class="py-4 px-4">${event.facultyCoordinator}</td>
                            <td data-label="Participants" class="py-4 px-4 text-center">${event.registered} / ${event.capacity}</td>
                            <td data-label="Status" class="py-4 px-4 text-center">
                                <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                    eventStatus === 'upcoming' ? 'bg-blue-100 text-blue-800' : 
                                    eventStatus === 'ongoing' ? 'bg-green-100 text-green-800' : 
                                    'bg-gray-100 text-gray-800'
                                }">
                                    ${eventStatus === 'upcoming' ? 'Upcoming' : 
                                     eventStatus === 'ongoing' ? 'Live' : 
                                     'Completed'}
                                </span>
                            </td>
                            <td data-label="Actions" class="py-4 px-4 text-center">
                                <div class="flex justify-center space-x-2">
                                    <button data-event-id="${event.id}" class="edit-event-btn p-1.5 text-blue-600 hover:bg-blue-50 rounded smooth-transition" title="Edit">
                                        <i data-lucide="edit" class="w-4 h-4"></i>
                                    </button>
                                    <button data-event-id="${event.id}" class="view-participants-btn p-1.5 text-green-600 hover:bg-green-50 rounded smooth-transition" title="Participants">
                                        <i data-lucide="users" class="w-4 h-4"></i>
                                    </button>
                                    <button data-event-id="${event.id}" class="delete-event-btn p-1.5 text-red-600 hover:bg-red-50 rounded smooth-transition" title="Delete">
                                        <i data-lucide="trash-2" class="w-4 h-4"></i>
                                    </button>
                                </div>
                            </td>
                        </tr>
                        `;
                    }).join('')}
                </tbody>
            </table>
        </div>
    `;
    
    const categoriesContent = `
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div class="border rounded-lg p-6 text-center smooth-transition card-hover">
                <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i data-lucide="cpu" class="w-8 h-8 text-blue-600"></i>
                </div>
                <h3 class="font-semibold text-gray-800 mb-2">Technology</h3>
                <p class="text-sm text-gray-600 mb-4">Coding competitions, tech talks, workshops</p>
                <div class="flex justify-between text-sm">
                    <span class="text-gray-500">Events:</span>
                    <span class="font-semibold">${state.events.filter(e => e.category === 'tech').length}</span>
                </div>
            </div>
            
            <div class="border rounded-lg p-6 text-center smooth-transition card-hover">
                <div class="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i data-lucide="music" class="w-8 h-8 text-purple-600"></i>
                </div>
                <h3 class="font-semibold text-gray-800 mb-2">Cultural</h3>
                <p class="text-sm text-gray-600 mb-4">Music, dance, performances, exhibitions</p>
                <div class="flex justify-between text-sm">
                    <span class="text-gray-500">Events:</span>
                    <span class="font-semibold">${state.events.filter(e => e.category === 'cultural').length}</span>
                </div>
            </div>
            
            <div class="border rounded-lg p-6 text-center smooth-transition card-hover">
                <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i data-lucide="trophy" class="w-8 h-8 text-green-600"></i>
                </div>
                <h3 class="font-semibold text-gray-800 mb-2">Sports</h3>
                <p class="text-sm text-gray-600 mb-4">Tournaments, matches, fitness events</p>
                <div class="flex justify-between text-sm">
                    <span class="text-gray-500">Events:</span>
                    <span class="font-semibold">${state.events.filter(e => e.category === 'sports').length}</span>
                </div>
            </div>
            
            <div class="border rounded-lg p-6 text-center smooth-transition card-hover">
                <div class="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i data-lucide="graduation-cap" class="w-8 h-8 text-yellow-600"></i>
                </div>
                <h3 class="font-semibold text-gray-800 mb-2">Academic</h3>
                <p class="text-sm text-gray-600 mb-4">Seminars, lectures, career guidance</p>
                <div class="flex justify-between text-sm">
                    <span class="text-gray-500">Events:</span>
                    <span class="font-semibold">${state.events.filter(e => e.category === 'academic').length}</span>
                </div>
            </div>
            
            <div class="border rounded-lg p-6 text-center smooth-transition card-hover">
                <div class="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i data-lucide="settings" class="w-8 h-8 text-pink-600"></i>
                </div>
                <h3 class="font-semibold text-gray-800 mb-2">Workshop</h3>
                <p class="text-sm text-gray-600 mb-4">Hands-on sessions, skill development</p>
                <div class="flex justify-between text-sm">
                    <span class="text-gray-500">Events:</span>
                    <span class="font-semibold">${state.events.filter(e => e.category === 'workshop').length}</span>
                </div>
            </div>
            
            <div class="border rounded-lg p-6 text-center smooth-transition card-hover">
                <div class="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i data-lucide="plus" class="w-8 h-8 text-indigo-600"></i>
                </div>
                <h3 class="font-semibold text-gray-800 mb-2">Add New Category</h3>
                <p class="text-sm text-gray-600 mb-4">Create a custom event category</p>
                <button class="w-full bg-indigo-600 text-white font-semibold py-2 rounded-lg hover:bg-indigo-700 smooth-transition">
                    Add Category
                </button>
            </div>
        </div>
    `;
    
    return `<div class="space-y-8 animate-fade-in">
        <div class="bg-white p-6 rounded-2xl shadow-sm border">
            <div class="flex flex-col md:flex-row md:items-center justify-between mb-6">
                <h2 class="text-xl font-semibold text-gray-800">Event Management</h2>
                <button id="create-event-btn" class="mt-4 md:mt-0 flex items-center space-x-2 bg-indigo-600 text-white font-semibold px-4 py-2 rounded-lg hover:bg-indigo-700 smooth-transition">
                    <i data-lucide="plus-circle"></i>
                    <span>Create Event</span>
                </button>
            </div>
            
            <div class="border-b border-gray-200">
                <nav class="-mb-px flex space-x-8" aria-label="Tabs">
                    <button data-tab="events" class="admin-tab-btn whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'events' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}">All Events</button>
                    <button data-tab="categories" class="admin-tab-btn whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'categories' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}">Event Categories</button>
                </nav>
            </div>
            
            <div class="mt-6">
                ${activeTab === 'events' ? eventsContent : categoriesContent}
            </div>
        </div>
    </div>`;
};

// Admin Topic Suggestions View
const AdminTopicSuggestions = () => {
    const pendingSuggestions = state.topicSuggestions.filter(s => s.status === 'under_review');
    const approvedSuggestions = state.topicSuggestions.filter(s => s.status === 'approved');
    const rejectedSuggestions = state.topicSuggestions.filter(s => s.status === 'rejected');
    
    return `<div class="space-y-8 animate-fade-in">
        <div class="bg-white p-6 rounded-2xl shadow-sm border">
            <h2 class="text-xl font-semibold text-gray-800 mb-6">Topic Suggestions Management</h2>
            
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div class="bg-blue-50 p-4 rounded-lg border border-blue-200">
                    <div class="flex items-center">
                        <div class="p-2 rounded-lg bg-blue-100 text-blue-600 mr-3">
                            <i data-lucide="clock"></i>
                        </div>
                        <div>
                            <p class="text-2xl font-bold text-blue-800">${pendingSuggestions.length}</p>
                            <p class="text-sm font-medium text-blue-600">Pending Review</p>
                        </div>
                    </div>
                </div>
                <div class="bg-green-50 p-4 rounded-lg border border-green-200">
                    <div class="flex items-center">
                        <div class="p-2 rounded-lg bg-green-100 text-green-600 mr-3">
                            <i data-lucide="check-circle"></i>
                        </div>
                        <div>
                            <p class="text-2xl font-bold text-green-800">${approvedSuggestions.length}</p>
                            <p class="text-sm font-medium text-green-600">Approved</p>
                        </div>
                    </div>
                </div>
                <div class="bg-red-50 p-4 rounded-lg border border-red-200">
                    <div class="flex items-center">
                        <div class="p-2 rounded-lg bg-red-100 text-red-600 mr-3">
                            <i data-lucide="x-circle"></i>
                        </div>
                        <div>
                            <p class="text-2xl font-bold text-red-800">${rejectedSuggestions.length}</p>
                            <p class="text-sm font-medium text-red-600">Rejected</p>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="space-y-6">
                <div>
                    <h3 class="text-lg font-semibold text-gray-700 mb-4">Pending Review</h3>
                    ${pendingSuggestions.length > 0 ? `
                    <div class="space-y-4">
                        ${pendingSuggestions.map(suggestion => `
                        <div class="p-4 border rounded-lg hover:bg-gray-50 smooth-transition">
                            <div class="flex justify-between items-start mb-2">
                                <h4 class="font-semibold text-gray-800">${suggestion.title}</h4>
                                <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getCategoryColor(suggestion.category)}">
                                    ${suggestion.category.charAt(0).toUpperCase() + suggestion.category.slice(1)}
                                </span>
                            </div>
                            <p class="text-sm text-gray-600 mb-3">${suggestion.description}</p>
                            <div class="flex justify-between items-center">
                                <div class="flex items-center text-sm text-gray-500">
                                    <i data-lucide="user" class="w-4 h-4 mr-1"></i>
                                    <span>Submitted by ${suggestion.submittedBy}</span>
                                    <span class="mx-2">•</span>
                                    <i data-lucide="thumbs-up" class="w-4 h-4 mr-1"></i>
                                    <span>${suggestion.votes} votes</span>
                                </div>
                                <div class="flex space-x-2">
                                    <button data-suggestion-id="${suggestion.id}" data-action="approve" class="suggestion-action-btn bg-green-600 text-white text-xs font-semibold px-3 py-1.5 rounded-md hover:bg-green-700 smooth-transition">
                                        Approve
                                    </button>
                                    <button data-suggestion-id="${suggestion.id}" data-action="reject" class="suggestion-action-btn bg-red-600 text-white text-xs font-semibold px-3 py-1.5 rounded-md hover:bg-red-700 smooth-transition">
                                        Reject
                                    </button>
                                </div>
                            </div>
                        </div>
                        `).join('')}
                    </div>
                    ` : `
                    <div class="text-center py-8">
                        <i data-lucide="check-circle" class="w-12 h-12 text-green-300 mx-auto mb-3"></i>
                        <p class="text-gray-500">No pending suggestions to review.</p>
                    </div>
                    `}
                </div>
                
                <div>
                    <h3 class="text-lg font-semibold text-gray-700 mb-4">Approved Suggestions</h3>
                    ${approvedSuggestions.length > 0 ? `
                    <div class="space-y-4">
                        ${approvedSuggestions.map(suggestion => `
                        <div class="p-4 border rounded-lg bg-green-50">
                            <div class="flex justify-between items-start mb-2">
                                <h4 class="font-semibold text-gray-800">${suggestion.title}</h4>
                                <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                    Approved
                                </span>
                            </div>
                            <p class="text-sm text-gray-600 mb-3">${suggestion.description}</p>
                            <div class="flex justify-between items-center">
                                <div class="text-sm text-gray-500">
                                    <span class="flex items-center">
                                        <i data-lucide="user" class="w-4 h-4 mr-1"></i>
                                        Submitted by ${suggestion.submittedBy}
                                    </span>
                                </div>
                                <button data-suggestion-id="${suggestion.id}" class="create-event-from-suggestion-btn bg-indigo-600 text-white text-xs font-semibold px-3 py-1.5 rounded-md hover:bg-indigo-700 smooth-transition">
                                    Create Event
                                </button>
                            </div>
                        </div>
                        `).join('')}
                    </div>
                    ` : `
                    <div class="text-center py-8">
                        <i data-lucide="lightbulb" class="w-12 h-12 text-gray-300 mx-auto mb-3"></i>
                        <p class="text-gray-500">No approved suggestions yet.</p>
                    </div>
                    `}
                </div>
                
                <div>
                    <h3 class="text-lg font-semibold text-gray-700 mb-4">Rejected Suggestions</h3>
                    ${rejectedSuggestions.length > 0 ? `
                    <div class="space-y-4">
                        ${rejectedSuggestions.map(suggestion => `
                        <div class="p-4 border rounded-lg bg-red-50">
                            <div class="flex justify-between items-start mb-2">
                                <h4 class="font-semibold text-gray-800">${suggestion.title}</h4>
                                <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                                    Rejected
                                </span>
                            </div>
                            <p class="text-sm text-gray-600 mb-3">${suggestion.description}</p>
                            ${suggestion.rejectionReason ? `
                            <div class="bg-white p-3 rounded border text-sm text-gray-600 mb-3">
                                <strong>Reason for rejection:</strong> ${suggestion.rejectionReason}
                            </div>
                            ` : ''}
                            <div class="text-sm text-gray-500">
                                <span class="flex items-center">
                                    <i data-lucide="user" class="w-4 h-4 mr-1"></i>
                                    Submitted by ${suggestion.submittedBy}
                                </span>
                            </div>
                        </div>
                        `).join('')}
                    </div>
                    ` : `
                    <div class="text-center py-8">
                        <i data-lucide="thumbs-up" class="w-12 h-12 text-gray-300 mx-auto mb-3"></i>
                        <p class="text-gray-500">No rejected suggestions.</p>
                    </div>
                    `}
                </div>
            </div>
        </div>
    </div>`;
};

// Admin User Management View
const AdminUserManagement = () => {
    const students = state.users.filter(u => u.role === 'student');
    const faculty = state.users.filter(u => u.role === 'faculty');
    const admins = state.users.filter(u => u.role === 'admin');
    
    return `<div class="space-y-8 animate-fade-in">
        <div class="bg-white p-6 rounded-2xl shadow-sm border">
            <div class="flex flex-col md:flex-row md:items-center justify-between mb-6">
                <h2 class="text-xl font-semibold text-gray-800">User Management</h2>
                <button id="add-user-btn" class="mt-4 md:mt-0 flex items-center space-x-2 bg-indigo-600 text-white font-semibold px-4 py-2 rounded-lg hover:bg-indigo-700 smooth-transition">
                    <i data-lucide="user-plus"></i>
                    <span>Add User</span>
                </button>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div class="bg-blue-50 p-4 rounded-lg border border-blue-200">
                    <div class="flex items-center">
                        <div class="p-2 rounded-lg bg-blue-100 text-blue-600 mr-3">
                            <i data-lucide="users"></i>
                        </div>
                        <div>
                            <p class="text-2xl font-bold text-blue-800">${students.length}</p>
                            <p class="text-sm font-medium text-blue-600">Students</p>
                        </div>
                    </div>
                </div>
                <div class="bg-green-50 p-4 rounded-lg border border-green-200">
                    <div class="flex items-center">
                        <div class="p-2 rounded-lg bg-green-100 text-green-600 mr-3">
                            <i data-lucide="user-check"></i>
                        </div>
                        <div>
                            <p class="text-2xl font-bold text-green-800">${faculty.length}</p>
                            <p class="text-sm font-medium text-green-600">Faculty</p>
                        </div>
                    </div>
                </div>
                <div class="bg-purple-50 p-4 rounded-lg border border-purple-200">
                    <div class="flex items-center">
                        <div class="p-2 rounded-lg bg-purple-100 text-purple-600 mr-3">
                            <i data-lucide="shield"></i>
                        </div>
                        <div>
                            <p class="text-2xl font-bold text-purple-800">${admins.length}</p>
                            <p class="text-sm font-medium text-purple-600">Administrators</p>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="space-y-6">
                <div>
                    <h3 class="text-lg font-semibold text-gray-700 mb-4">Students</h3>
                    <div class="overflow-x-auto">
                        <table class="w-full text-left responsive-table">
                            <thead>
                                <tr class="text-sm text-gray-500 border-b">
                                    <th class="py-3 px-4 font-medium">Name</th>
                                    <th class="py-3 px-4 font-medium">Email</th>
                                    <th class="py-3 px-4 font-medium">Department</th>
                                    <th class="py-3 px-4 font-medium text-center">Status</th>
                                    <th class="py-3 px-4 font-medium text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${students.map(user => `
                                <tr class="border-b last:border-0 hover:bg-gray-50">
                                    <td data-label="Name" class="py-4 px-4 font-medium">${user.name}</td>
                                    <td data-label="Email" class="py-4 px-4">${user.email}</td>
                                    <td data-label="Department" class="py-4 px-4">${user.department}</td>
                                    <td data-label="Status" class="py-4 px-4 text-center">
                                        <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                            ${user.status}
                                        </span>
                                    </td>
                                    <td data-label="Actions" class="py-4 px-4 text-center">
                                        <div class="flex justify-center space-x-2">
                                            <button data-user-id="${user.id}" class="edit-user-btn p-1.5 text-blue-600 hover:bg-blue-50 rounded smooth-transition" title="Edit">
                                                <i data-lucide="edit" class="w-4 h-4"></i>
                                            </button>
                                            <button data-user-id="${user.id}" class="deactivate-user-btn p-1.5 text-red-600 hover:bg-red-50 rounded smooth-transition" title="Deactivate">
                                                <i data-lucide="user-x" class="w-4 h-4"></i>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                </div>
                
                <div>
                    <h3 class="text-lg font-semibold text-gray-700 mb-4">Faculty</h3>
                    <div class="overflow-x-auto">
                        <table class="w-full text-left responsive-table">
                            <thead>
                                <tr class="text-sm text-gray-500 border-b">
                                    <th class="py-3 px-4 font-medium">Name</th>
                                    <th class="py-3 px-4 font-medium">Email</th>
                                    <th class="py-3 px-4 font-medium">Department</th>
                                    <th class="py-3 px-4 font-medium text-center">Status</th>
                                    <th class="py-3 px-4 font-medium text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${faculty.map(user => `
                                <tr class="border-b last:border-0 hover:bg-gray-50">
                                    <td data-label="Name" class="py-4 px-4 font-medium">${user.name}</td>
                                    <td data-label="Email" class="py-4 px-4">${user.email}</td>
                                    <td data-label="Department" class="py-4 px-4">${user.department}</td>
                                    <td data-label="Status" class="py-4 px-4 text-center">
                                        <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                            ${user.status}
                                        </span>
                                    </td>
                                    <td data-label="Actions" class="py-4 px-4 text-center">
                                        <div class="flex justify-center space-x-2">
                                            <button data-user-id="${user.id}" class="edit-user-btn p-1.5 text-blue-600 hover:bg-blue-50 rounded smooth-transition" title="Edit">
                                                <i data-lucide="edit" class="w-4 h-4"></i>
                                            </button>
                                            <button data-user-id="${user.id}" class="deactivate-user-btn p-1.5 text-red-600 hover:bg-red-50 rounded smooth-transition" title="Deactivate">
                                                <i data-lucide="user-x" class="w-4 h-4"></i>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                </div>
                
                <div>
                    <h3 class="text-lg font-semibold text-gray-700 mb-4">Administrators</h3>
                    <div class="overflow-x-auto">
                        <table class="w-full text-left responsive-table">
                            <thead>
                                <tr class="text-sm text-gray-500 border-b">
                                    <th class="py-3 px-4 font-medium">Name</th>
                                    <th class="py-3 px-4 font-medium">Email</th>
                                    <th class="py-3 px-4 font-medium">Department</th>
                                    <th class="py-3 px-4 font-medium text-center">Status</th>
                                    <th class="py-3 px-4 font-medium text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${admins.map(user => `
                                <tr class="border-b last:border-0 hover:bg-gray-50">
                                    <td data-label="Name" class="py-4 px-4 font-medium">${user.name}</td>
                                    <td data-label="Email" class="py-4 px-4">${user.email}</td>
                                    <td data-label="Department" class="py-4 px-4">${user.department}</td>
                                    <td data-label="Status" class="py-4 px-4 text-center">
                                        <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                            ${user.status}
                                        </span>
                                    </td>
                                    <td data-label="Actions" class="py-4 px-4 text-center">
                                        <div class="flex justify-center space-x-2">
                                            <button data-user-id="${user.id}" class="edit-user-btn p-1.5 text-blue-600 hover:bg-blue-50 rounded smooth-transition" title="Edit">
                                                <i data-lucide="edit" class="w-4 h-4"></i>
                                            </button>
                                            ${user.id !== 203 ? `<button data-user-id="${user.id}" class="deactivate-user-btn p-1.5 text-red-600 hover:bg-red-50 rounded smooth-transition" title="Deactivate">
                                                <i data-lucide="user-x" class="w-4 h-4"></i>
                                            </button>` : ''}
                                        </div>
                                    </td>
                                </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    </div>`;
};

// Admin Analytics View
const AdminAnalytics = () => {
    const totalEvents = state.events.length;
    const totalParticipants = state.events.reduce((sum, event) => sum + event.participants.length, 0);
    const upcomingEvents = state.events.filter(e => getEventStatus(e) === 'upcoming').length;
    const completedEvents = state.events.filter(e => getEventStatus(e) === 'completed').length;
    
    // Calculate event distribution by category
    const eventDistribution = {};
    state.events.forEach(event => {
        if (!eventDistribution[event.category]) {
            eventDistribution[event.category] = 0;
        }
        eventDistribution[event.category]++;
    });
    
    // Calculate participation by department
    const departmentParticipation = {};
    state.events.forEach(event => {
        event.participants.forEach(participant => {
            if (!departmentParticipation[participant.department]) {
                departmentParticipation[participant.department] = 0;
            }
            departmentParticipation[participant.department]++;
        });
    });
    
    // Calculate user distribution by role
    const userDistribution = {
        student: state.users.filter(u => u.role === 'student').length,
        faculty: state.users.filter(u => u.role === 'faculty').length,
        admin: state.users.filter(u => u.role === 'admin').length
    };
    
    return `<div class="space-y-8 animate-fade-in">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div class="bg-white p-6 rounded-2xl shadow-sm border smooth-transition card-hover">
                <div class="flex items-center">
                    <div class="p-3 rounded-lg bg-blue-100 text-blue-600"><i data-lucide="calendar"></i></div>
                    <div class="ml-4">
                        <p class="text-2xl font-bold text-gray-800">${totalEvents}</p>
                        <p class="text-sm font-medium text-gray-500">Total Events</p>
                    </div>
                </div>
            </div>
            <div class="bg-white p-6 rounded-2xl shadow-sm border smooth-transition card-hover">
                <div class="flex items-center">
                    <div class="p-3 rounded-lg bg-green-100 text-green-600"><i data-lucide="users"></i></div>
                    <div class="ml-4">
                        <p class="text-2xl font-bold text-gray-800">${totalParticipants}</p>
                        <p class="text-sm font-medium text-gray-500">Total Participants</p>
                    </div>
                </div>
            </div>
            <div class="bg-white p-6 rounded-2xl shadow-sm border smooth-transition card-hover">
                <div class="flex items-center">
                    <div class="p-3 rounded-lg bg-purple-100 text-purple-600"><i data-lucide="user-check"></i></div>
                    <div class="ml-4">
                        <p class="text-2xl font-bold text-gray-800">${state.users.length}</p>
                        <p class="text-sm font-medium text-gray-500">Total Users</p>
                    </div>
                </div>
            </div>
            <div class="bg-white p-6 rounded-2xl shadow-sm border smooth-transition card-hover">
                <div class="flex items-center">
                    <div class="p-3 rounded-lg bg-yellow-100 text-yellow-600"><i data-lucide="trending-up"></i></div>
                    <div class="ml-4">
                        <p class="text-2xl font-bold text-gray-800">${upcomingEvents}</p>
                        <p class="text-sm font-medium text-gray-500">Upcoming Events</p>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div class="bg-white p-6 rounded-2xl shadow-sm border">
                <h2 class="text-xl font-semibold text-gray-800 mb-4">Event Distribution by Category</h2>
                <div class="space-y-4">
                    ${Object.entries(eventDistribution).map(([category, count]) => {
                        const percentage = totalEvents > 0 ? (count / totalEvents * 100).toFixed(1) : 0;
                        return `
                        <div class="w-full">
                            <div class="flex justify-between mb-1">
                                <span class="text-base font-medium ${getCategoryColor(category).split(' ')[1]}">${category.charAt(0).toUpperCase() + category.slice(1)}</span>
                                <span class="text-sm font-medium ${getCategoryColor(category).split(' ')[1]}">${count} (${percentage}%)</span>
                            </div>
                            <div class="w-full bg-gray-200 rounded-full h-2.5">
                                <div class="h-2.5 rounded-full smooth-transition ${getCategoryColor(category).split(' ')[0]}" style="width: ${percentage}%"></div>
                            </div>
                        </div>
                        `;
                    }).join('')}
                </div>
            </div>
            
            <div class="bg-white p-6 rounded-2xl shadow-sm border">
                <h2 class="text-xl font-semibold text-gray-800 mb-4">User Distribution by Role</h2>
                <div class="space-y-4">
                    <div class="w-full">
                        <div class="flex justify-between mb-1">
                            <span class="text-base font-medium text-blue-700">Students</span>
                            <span class="text-sm font-medium text-blue-700">${userDistribution.student} (${((userDistribution.student / state.users.length) * 100).toFixed(1)}%)</span>
                        </div>
                        <div class="w-full bg-gray-200 rounded-full h-2.5">
                            <div class="bg-blue-600 h-2.5 rounded-full smooth-transition" style="width: ${(userDistribution.student / state.users.length) * 100}%"></div>
                        </div>
                    </div>
                    <div class="w-full">
                        <div class="flex justify-between mb-1">
                            <span class="text-base font-medium text-green-700">Faculty</span>
                            <span class="text-sm font-medium text-green-700">${userDistribution.faculty} (${((userDistribution.faculty / state.users.length) * 100).toFixed(1)}%)</span>
                        </div>
                        <div class="w-full bg-gray-200 rounded-full h-2.5">
                            <div class="bg-green-600 h-2.5 rounded-full smooth-transition" style="width: ${(userDistribution.faculty / state.users.length) * 100}%"></div>
                        </div>
                    </div>
                    <div class="w-full">
                        <div class="flex justify-between mb-1">
                            <span class="text-base font-medium text-purple-700">Administrators</span>
                            <span class="text-sm font-medium text-purple-700">${userDistribution.admin} (${((userDistribution.admin / state.users.length) * 100).toFixed(1)}%)</span>
                        </div>
                        <div class="w-full bg-gray-200 rounded-full h-2.5">
                            <div class="bg-purple-600 h-2.5 rounded-full smooth-transition" style="width: ${(userDistribution.admin / state.users.length) * 100}%"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="bg-white p-6 rounded-2xl shadow-sm border">
            <div class="flex justify-between items-center mb-4">
                <h2 class="text-xl font-semibold text-gray-800">Platform Reports</h2>
                <div class="flex space-x-2">
                    <button id="download-events-csv" class="flex items-center space-x-2 bg-gray-100 text-gray-800 font-semibold px-4 py-2 rounded-lg hover:bg-gray-200 smooth-transition">
                        <i data-lucide="download"></i>
                        <span>Events CSV</span>
                    </button>
                    <button id="download-users-csv" class="flex items-center space-x-2 bg-gray-100 text-gray-800 font-semibold px-4 py-2 rounded-lg hover:bg-gray-200 smooth-transition">
                        <i data-lucide="download"></i>
                        <span>Users CSV</span>
                    </button>
                </div>
            </div>
            <div class="overflow-x-auto">
                <table class="w-full text-left responsive-table">
                    <thead>
                        <tr class="text-sm text-gray-500 border-b">
                            <th class="py-3 px-4 font-medium">Metric</th>
                            <th class="py-3 px-4 font-medium text-center">Count</th>
                            <th class="py-3 px-4 font-medium text-center">Percentage</th>
                            <th class="py-3 px-4 font-medium">Trend</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="border-b last:border-0 hover:bg-gray-50">
                            <td data-label="Metric" class="py-4 px-4 font-medium">Total Events</td>
                            <td data-label="Count" class="py-4 px-4 text-center">${totalEvents}</td>
                            <td data-label="Percentage" class="py-4 px-4 text-center">100%</td>
                            <td data-label="Trend" class="py-4 px-4">
                                <div class="flex items-center text-green-600">
                                    <i data-lucide="trending-up" class="w-4 h-4 mr-1"></i>
                                    <span>12% increase</span>
                                </div>
                            </td>
                        </tr>
                        <tr class="border-b last:border-0 hover:bg-gray-50">
                            <td data-label="Metric" class="py-4 px-4 font-medium">Upcoming Events</td>
                            <td data-label="Count" class="py-4 px-4 text-center">${upcomingEvents}</td>
                            <td data-label="Percentage" class="py-4 px-4 text-center">${((upcomingEvents / totalEvents) * 100).toFixed(1)}%</td>
                            <td data-label="Trend" class="py-4 px-4">
                                <div class="flex items-center text-blue-600">
                                    <i data-lucide="clock" class="w-4 h-4 mr-1"></i>
                                    <span>Scheduled</span>
                                </div>
                            </td>
                        </tr>
                        <tr class="border-b last:border-0 hover:bg-gray-50">
                            <td data-label="Metric" class="py-4 px-4 font-medium">Completed Events</td>
                            <td data-label="Count" class="py-4 px-4 text-center">${completedEvents}</td>
                            <td data-label="Percentage" class="py-4 px-4 text-center">${((completedEvents / totalEvents) * 100).toFixed(1)}%</td>
                            <td data-label="Trend" class="py-4 px-4">
                                <div class="flex items-center text-gray-600">
                                    <i data-lucide="check-circle" class="w-4 h-4 mr-1"></i>
                                    <span>Completed</span>
                                </div>
                            </td>
                        </tr>
                        <tr class="border-b last:border-0 hover:bg-gray-50">
                            <td data-label="Metric" class="py-4 px-4 font-medium">Total Participants</td>
                            <td data-label="Count" class="py-4 px-4 text-center">${totalParticipants}</td>
                            <td data-label="Percentage" class="py-4 px-4 text-center">-</td>
                            <td data-label="Trend" class="py-4 px-4">
                                <div class="flex items-center text-green-600">
                                    <i data-lucide="trending-up" class="w-4 h-4 mr-1"></i>
                                    <span>18% increase</span>
                                </div>
                            </td>
                        </tr>
                        <tr class="border-b last:border-0 hover:bg-gray-50">
                            <td data-label="Metric" class="py-4 px-4 font-medium">Active Users</td>
                            <td data-label="Count" class="py-4 px-4 text-center">${state.users.length}</td>
                            <td data-label="Percentage" class="py-4 px-4 text-center">100%</td>
                            <td data-label="Trend" class="py-4 px-4">
                                <div class="flex items-center text-green-600">
                                    <i data-lucide="trending-up" class="w-4 h-4 mr-1"></i>
                                    <span>8% increase</span>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>`;
};