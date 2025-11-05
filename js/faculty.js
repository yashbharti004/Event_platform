// Faculty Dashboard View
const FacultyDashboard = () => {
    const managedEvents = state.events.filter(e => state.facultyData.managedEvents.includes(e.id));
    const upcomingEvents = managedEvents.filter(e => getEventStatus(e) === 'upcoming');
    const ongoingEvents = managedEvents.filter(e => getEventStatus(e) === 'ongoing');
    const totalParticipants = managedEvents.reduce((sum, event) => sum + event.participants.length, 0);
    
    return `<div class="space-y-8 animate-fade-in">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div class="bg-white p-6 rounded-2xl shadow-sm border smooth-transition card-hover">
                <div class="flex items-center">
                    <div class="p-3 rounded-lg bg-blue-100 text-blue-600"><i data-lucide="calendar"></i></div>
                    <div class="ml-4">
                        <p class="text-2xl font-bold text-gray-800">${managedEvents.length}</p>
                        <p class="text-sm font-medium text-gray-500">Managed Events</p>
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
                    <div class="p-3 rounded-lg bg-purple-100 text-purple-600"><i data-lucide="zap"></i></div>
                    <div class="ml-4">
                        <p class="text-2xl font-bold text-gray-800">${ongoingEvents.length}</p>
                        <p class="text-sm font-medium text-gray-500">Live Events</p>
                    </div>
                </div>
            </div>
            <div class="bg-white p-6 rounded-2xl shadow-sm border smooth-transition card-hover">
                <div class="flex items-center">
                    <div class="p-3 rounded-lg bg-yellow-100 text-yellow-600"><i data-lucide="clock"></i></div>
                    <div class="ml-4">
                        <p class="text-2xl font-bold text-gray-800">${upcomingEvents.length}</p>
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
                                <p class="text-sm text-gray-500">View and edit your events</p>
                            </div>
                        </div>
                        <i data-lucide="chevron-right" class="text-gray-400"></i>
                    </button>
                    
                    <button data-view="Participant Management" class="nav-button w-full flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 smooth-transition">
                        <div class="flex items-center">
                            <div class="p-2 rounded-lg bg-blue-100 text-blue-600 mr-3">
                                <i data-lucide="users"></i>
                            </div>
                            <div class="text-left">
                                <p class="font-semibold text-gray-800">Participant Management</p>
                                <p class="text-sm text-gray-500">Manage event participants</p>
                            </div>
                        </div>
                        <i data-lucide="chevron-right" class="text-gray-400"></i>
                    </button>
                </div>
            </div>
            
            <div class="bg-white p-6 rounded-2xl shadow-sm border">
                <h2 class="text-xl font-semibold text-gray-800 mb-4">Recent Events</h2>
                <div class="space-y-4">
                    ${managedEvents.slice(0, 3).map(event => {
                        const eventStatus = getEventStatus(event);
                        return `
                        <div class="flex items-center justify-between p-3 border rounded-lg">
                            <div class="flex items-center space-x-3">
                                <div class="flex-shrink-0 w-10 h-10 ${getCategoryColor(event.category)} rounded-lg flex items-center justify-center">
                                    <i data-lucide="${getCategoryIcon(event.category)}" class="w-4 h-4"></i>
                                </div>
                                <div>
                                    <p class="font-semibold text-gray-800">${event.title}</p>
                                    <p class="text-xs text-gray-500">${event.participants.length} participants</p>
                                </div>
                            </div>
                            <span class="text-xs font-medium px-2 py-1 rounded-full ${
                                eventStatus === 'upcoming' ? 'bg-blue-100 text-blue-800' : 
                                eventStatus === 'ongoing' ? 'bg-green-100 text-green-800' : 
                                'bg-gray-100 text-gray-800'
                            }">
                                ${eventStatus === 'upcoming' ? 'Upcoming' : 
                                 eventStatus === 'ongoing' ? 'Live' : 
                                 'Completed'}
                            </span>
                        </div>
                        `;
                    }).join('')}
                </div>
            </div>
        </div>
    </div>`;
};

// Faculty Event Management View
const FacultyEventManagement = () => {
    const managedEvents = state.events.filter(e => state.facultyData.managedEvents.includes(e.id));
    const activeTab = state.facultyTab || 'myEvents';
    
    const myEventsContent = `
        <div class="overflow-x-auto">
            <table class="w-full text-left responsive-table">
                <thead>
                    <tr class="text-sm text-gray-500 border-b">
                        <th class="py-3 px-4 font-medium">Event</th>
                        <th class="py-3 px-4 font-medium">Date</th>
                        <th class="py-3 px-4 font-medium text-center">Participants</th>
                        <th class="py-3 px-4 font-medium text-center">Status</th>
                        <th class="py-3 px-4 font-medium text-center">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${managedEvents.map(event => {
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
                            <td data-label="Participants" class="py-4 px-4 text-center">${event.participants.length} / ${event.capacity}</td>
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
    
    const allEventsContent = `
        <div class="overflow-x-auto">
            <table class="w-full text-left responsive-table">
                <thead>
                    <tr class="text-sm text-gray-500 border-b">
                        <th class="py-3 px-4 font-medium">Event</th>
                        <th class="py-3 px-4 font-medium">Date</th>
                        <th class="py-3 px-4 font-medium">Organizer</th>
                        <th class="py-3 px-4 font-medium text-center">Participants</th>
                        <th class="py-3 px-4 font-medium text-center">Status</th>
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
                        </tr>
                        `;
                    }).join('')}
                </tbody>
            </table>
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
                    <button data-tab="myEvents" class="faculty-tab-btn whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'myEvents' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}">My Events</button>
                    <button data-tab="allEvents" class="faculty-tab-btn whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'allEvents' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}">All College Events</button>
                </nav>
            </div>
            
            <div class="mt-6">
                ${activeTab === 'myEvents' ? myEventsContent : allEventsContent}
            </div>
        </div>
    </div>`;
};

// Faculty Participant Management View
const FacultyParticipantManagement = () => {
    const managedEvents = state.events.filter(e => state.facultyData.managedEvents.includes(e.id));
    
    return `<div class="space-y-8 animate-fade-in">
        <div class="bg-white p-6 rounded-2xl shadow-sm border">
            <h2 class="text-xl font-semibold text-gray-800 mb-6">Participant Management</h2>
            
            <div class="space-y-6">
                ${managedEvents.map(event => {
                    const checkedIn = event.participants.filter(p => p.checkIn !== null).length;
                    return `
                    <div class="border rounded-lg overflow-hidden">
                        <div class="bg-gray-50 px-4 py-3 border-b flex justify-between items-center">
                            <div>
                                <h3 class="font-semibold text-gray-800">${event.title}</h3>
                                <p class="text-sm text-gray-500">${formatDate(event.date)} • ${event.location}</p>
                            </div>
                            <div class="text-right">
                                <p class="text-sm font-medium text-gray-700">${checkedIn} / ${event.participants.length} checked in</p>
                                <p class="text-xs text-gray-500">${event.participants.length} total participants</p>
                            </div>
                        </div>
                        <div class="overflow-x-auto">
                            <table class="w-full text-left responsive-table">
                                <thead>
                                    <tr class="text-sm text-gray-500 border-b">
                                        <th class="py-3 px-4 font-medium">Name</th>
                                        <th class="py-3 px-4 font-medium">Email</th>
                                        <th class="py-3 px-4 font-medium">Department</th>
                                        <th class="py-3 px-4 font-medium text-center">Check-in Status</th>
                                        <th class="py-3 px-4 font-medium text-center">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${event.participants.map(participant => `
                                    <tr class="border-b last:border-0 hover:bg-gray-50">
                                        <td data-label="Name" class="py-3 px-4 font-medium">${participant.name}</td>
                                        <td data-label="Email" class="py-3 px-4">${participant.email}</td>
                                        <td data-label="Department" class="py-3 px-4">${participant.department}</td>
                                        <td data-label="Check-in Status" class="py-3 px-4 text-center">
                                            ${participant.checkIn ? 
                                                `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                                    Checked in at ${formatTime(participant.checkIn)}
                                                </span>` :
                                                `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                                                    Not checked in
                                                </span>`
                                            }
                                        </td>
                                        <td data-label="Actions" class="py-3 px-4 text-center">
                                            ${!participant.checkIn ? 
                                                `<button data-event-id="${event.id}" data-participant-id="${participant.id}" class="check-in-btn bg-indigo-600 text-white text-xs font-semibold px-3 py-1.5 rounded-md hover:bg-indigo-700 smooth-transition">
                                                    Check In
                                                </button>` :
                                                `<button data-event-id="${event.id}" data-participant-id="${participant.id}" class="undo-check-in-btn bg-gray-600 text-white text-xs font-semibold px-3 py-1.5 rounded-md hover:bg-gray-700 smooth-transition">
                                                    Undo
                                                </button>`
                                            }
                                        </td>
                                    </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                        ${event.participants.length === 0 ? 
                        `<div class="text-center py-8">
                            <i data-lucide="users" class="w-12 h-12 text-gray-300 mx-auto mb-3"></i>
                            <p class="text-gray-500">No participants registered for this event yet.</p>
                        </div>` : ''}
                    </div>
                    `;
                }).join('')}
            </div>
        </div>
    </div>`;
};

// Faculty Analytics View
const FacultyAnalytics = () => {
    const managedEvents = state.events.filter(e => state.facultyData.managedEvents.includes(e.id));
    const totalParticipants = managedEvents.reduce((sum, event) => sum + event.participants.length, 0);
    const checkedInParticipants = managedEvents.reduce((sum, event) => 
        sum + event.participants.filter(p => p.checkIn !== null).length, 0);
    
    // Calculate participation by department
    const departmentParticipation = {};
    managedEvents.forEach(event => {
        event.participants.forEach(participant => {
            if (!departmentParticipation[participant.department]) {
                departmentParticipation[participant.department] = 0;
            }
            departmentParticipation[participant.department]++;
        });
    });
    
    // Calculate event type distribution
    const eventTypeDistribution = {};
    managedEvents.forEach(event => {
        if (!eventTypeDistribution[event.category]) {
            eventTypeDistribution[event.category] = 0;
        }
        eventTypeDistribution[event.category] += event.participants.length;
    });
    
    return `<div class="space-y-8 animate-fade-in">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div class="bg-white p-6 rounded-2xl shadow-sm border smooth-transition card-hover">
                <div class="flex items-center">
                    <div class="p-3 rounded-lg bg-blue-100 text-blue-600"><i data-lucide="calendar"></i></div>
                    <div class="ml-4">
                        <p class="text-2xl font-bold text-gray-800">${managedEvents.length}</p>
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
                        <p class="text-2xl font-bold text-gray-800">${checkedInParticipants}</p>
                        <p class="text-sm font-medium text-gray-500">Checked In</p>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div class="bg-white p-6 rounded-2xl shadow-sm border">
                <h2 class="text-xl font-semibold text-gray-800 mb-4">Participation by Department</h2>
                <div class="space-y-4">
                    ${Object.entries(departmentParticipation).map(([dept, count]) => {
                        const percentage = totalParticipants > 0 ? (count / totalParticipants * 100).toFixed(1) : 0;
                        return `
                        <div class="w-full">
                            <div class="flex justify-between mb-1">
                                <span class="text-base font-medium text-indigo-700">${dept}</span>
                                <span class="text-sm font-medium text-indigo-700">${count} (${percentage}%)</span>
                            </div>
                            <div class="w-full bg-gray-200 rounded-full h-2.5">
                                <div class="bg-indigo-600 h-2.5 rounded-full smooth-transition" style="width: ${percentage}%"></div>
                            </div>
                        </div>
                        `;
                    }).join('')}
                    ${Object.keys(departmentParticipation).length === 0 ? 
                    `<p class="text-gray-500 text-center py-4">No participation data available.</p>` : ''}
                </div>
            </div>
            
            <div class="bg-white p-6 rounded-2xl shadow-sm border">
                <h2 class="text-xl font-semibold text-gray-800 mb-4">Event Type Distribution</h2>
                <div class="space-y-4">
                    ${Object.entries(eventTypeDistribution).map(([type, count]) => {
                        const percentage = totalParticipants > 0 ? (count / totalParticipants * 100).toFixed(1) : 0;
                        return `
                        <div class="w-full">
                            <div class="flex justify-between mb-1">
                                <span class="text-base font-medium ${getCategoryColor(type).split(' ')[1]}">${type.charAt(0).toUpperCase() + type.slice(1)}</span>
                                <span class="text-sm font-medium ${getCategoryColor(type).split(' ')[1]}">${count} (${percentage}%)</span>
                            </div>
                            <div class="w-full bg-gray-200 rounded-full h-2.5">
                                <div class="h-2.5 rounded-full smooth-transition ${getCategoryColor(type).split(' ')[0]}" style="width: ${percentage}%"></div>
                            </div>
                        </div>
                        `;
                    }).join('')}
                    ${Object.keys(eventTypeDistribution).length === 0 ? 
                    `<p class="text-gray-500 text-center py-4">No event type data available.</p>` : ''}
                </div>
            </div>
        </div>
        
        <div class="bg-white p-6 rounded-2xl shadow-sm border">
            <div class="flex justify-between items-center mb-4">
                <h2 class="text-xl font-semibold text-gray-800">Event Reports</h2>
                <button id="download-analytics-csv" class="flex items-center space-x-2 bg-gray-100 text-gray-800 font-semibold px-4 py-2 rounded-lg hover:bg-gray-200 smooth-transition">
                    <i data-lucide="download"></i>
                    <span>Export CSV</span>
                </button>
            </div>
            <div class="overflow-x-auto">
                <table class="w-full text-left responsive-table">
                    <thead>
                        <tr class="text-sm text-gray-500 border-b">
                            <th class="py-3 px-4 font-medium">Event</th>
                            <th class="py-3 px-4 font-medium">Date</th>
                            <th class="py-3 px-4 font-medium text-center">Capacity</th>
                            <th class="py-3 px-4 font-medium text-center">Registered</th>
                            <th class="py-3 px-4 font-medium text-center">Checked In</th>
                            <th class="py-3 px-4 font-medium text-center">Attendance Rate</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${managedEvents.map(event => {
                            const checkedIn = event.participants.filter(p => p.checkIn !== null).length;
                            const attendanceRate = event.participants.length > 0 ? 
                                ((checkedIn / event.participants.length) * 100).toFixed(1) : 0;
                            return `
                            <tr class="border-b last:border-0 hover:bg-gray-50">
                                <td data-label="Event" class="py-4 px-4 font-medium">${event.title}</td>
                                <td data-label="Date" class="py-4 px-4">${formatDate(event.date)}</td>
                                <td data-label="Capacity" class="py-4 px-4 text-center">${event.capacity}</td>
                                <td data-label="Registered" class="py-4 px-4 text-center">${event.participants.length}</td>
                                <td data-label="Checked In" class="py-4 px-4 text-center">${checkedIn}</td>
                                <td data-label="Attendance Rate" class="py-4 px-4 text-center">
                                    <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                        attendanceRate >= 80 ? 'bg-green-100 text-green-800' :
                                        attendanceRate >= 50 ? 'bg-yellow-100 text-yellow-800' :
                                        'bg-red-100 text-red-800'
                                    }">
                                        ${attendanceRate}%
                                    </span>
                                </td>
                            </tr>
                            `;
                        }).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    </div>`;
};