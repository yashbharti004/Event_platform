// Student Dashboard View
const StudentDashboard = () => {
    const registeredEvents = state.events.filter(e => e.isRegistered);
    const upcomingEvents = state.events.filter(e => getEventStatus(e) === 'upcoming').slice(0, 3);
    const ongoingEvents = state.events.filter(e => getEventStatus(e) === 'ongoing');
    
    return `<div class="space-y-8 animate-fade-in">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div class="bg-white p-6 rounded-2xl shadow-sm border smooth-transition card-hover">
                <div class="flex items-center">
                    <div class="p-3 rounded-lg bg-blue-100 text-blue-600"><i data-lucide="calendar"></i></div>
                    <div class="ml-4">
                        <p class="text-2xl font-bold text-gray-800">${registeredEvents.length}</p>
                        <p class="text-sm font-medium text-gray-500">Registered Events</p>
                    </div>
                </div>
            </div>
            <div class="bg-white p-6 rounded-2xl shadow-sm border smooth-transition card-hover">
                <div class="flex items-center">
                    <div class="p-3 rounded-lg bg-green-100 text-green-600"><i data-lucide="clock"></i></div>
                    <div class="ml-4">
                        <p class="text-2xl font-bold text-gray-800">${upcomingEvents.length}</p>
                        <p class="text-sm font-medium text-gray-500">Upcoming Events</p>
                    </div>
                </div>
            </div>
            <div class="bg-white p-6 rounded-2xl shadow-sm border smooth-transition card-hover">
                <div class="flex items-center">
                    <div class="p-3 rounded-lg bg-purple-100 text-purple-600"><i data-lucide="zap"></i></div>
                    <div class="ml-4">
                        <p class="text-2xl font-bold text-gray-800">${ongoingEvents.length}</p>
                        <p class="text-sm font-medium text-gray-500">Live Now</p>
                    </div>
                </div>
            </div>
        </div>
        
        ${ongoingEvents.length > 0 ? `
        <div class="bg-white p-6 rounded-2xl shadow-sm border">
            <h2 class="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                <i data-lucide="zap" class="mr-2 text-yellow-500"></i>Live Events Happening Now
            </h2>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                ${ongoingEvents.map(event => `
                <div class="event-card ${event.category} p-4 rounded-lg border smooth-transition card-hover">
                    <div class="flex justify-between items-start mb-2">
                        <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getCategoryColor(event.category)}">
                            <i data-lucide="${getCategoryIcon(event.category)}" class="w-3 h-3 mr-1"></i>
                            ${event.category.charAt(0).toUpperCase() + event.category.slice(1)}
                        </span>
                        <span class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800 pulse-live">
                            <i data-lucide="circle" class="w-2 h-2 mr-1 fill-current"></i>
                            LIVE
                        </span>
                    </div>
                    <h3 class="font-bold text-gray-800 mb-1">${event.title}</h3>
                    <p class="text-sm text-gray-600 mb-2 truncate">${event.description}</p>
                    <div class="flex items-center text-xs text-gray-500 mb-2">
                        <i data-lucide="map-pin" class="w-3 h-3 mr-1"></i>
                        <span>${event.location}</span>
                    </div>
                    <button data-event-id="${event.id}" class="view-event-details-btn w-full mt-2 bg-indigo-600 text-white text-sm font-semibold py-1.5 rounded-md hover:bg-indigo-700 smooth-transition">View Details</button>
                </div>
                `).join('')}
            </div>
        </div>
        ` : ''}
        
        <div class="bg-white p-6 rounded-2xl shadow-sm border">
            <h2 class="text-xl font-semibold text-gray-800 mb-4">Upcoming Events</h2>
            <div class="space-y-4">
                ${upcomingEvents.map(event => `
                <div class="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 smooth-transition">
                    <div class="flex items-center space-x-4">
                        <div class="flex-shrink-0 w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                            <i data-lucide="${getCategoryIcon(event.category)}" class="text-indigo-600"></i>
                        </div>
                        <div>
                            <h3 class="font-semibold text-gray-800">${event.title}</h3>
                            <p class="text-sm text-gray-500">${formatDate(event.date)} • ${event.location}</p>
                        </div>
                    </div>
                    <div class="flex items-center space-x-2">
                        <span class="text-xs font-medium px-2 py-1 rounded-full ${getEventStatus(event) === 'upcoming' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}">
                            ${getDaysRemaining(event.date)} days left
                        </span>
                        <button data-event-id="${event.id}" class="view-event-details-btn text-indigo-600 hover:text-indigo-800 smooth-transition">
                            <i data-lucide="chevron-right"></i>
                        </button>
                    </div>
                </div>
                `).join('')}
            </div>
        </div>
    </div>`;
};

// All Events View
const AllEventsView = () => {
    let filteredEvents = [...state.events];
    
    // Apply category filter
    if (state.eventFilter !== 'all') {
        filteredEvents = filteredEvents.filter(event => event.category === state.eventFilter);
    }
    
    // Apply search filter
    if (state.searchQuery) {
        const query = state.searchQuery.toLowerCase();
        filteredEvents = filteredEvents.filter(event => 
            event.title.toLowerCase().includes(query) || 
            event.description.toLowerCase().includes(query) ||
            event.tags.some(tag => tag.toLowerCase().includes(query))
        );
    }
    
    const categories = [
        { id: 'all', name: 'All Events', icon: 'grid' },
        { id: 'tech', name: 'Technology', icon: 'cpu' },
        { id: 'cultural', name: 'Cultural', icon: 'music' },
        { id: 'sports', name: 'Sports', icon: 'trophy' },
        { id: 'academic', name: 'Academic', icon: 'graduation-cap' },
        { id: 'workshop', name: 'Workshop', icon: 'settings' }
    ];
    
    return `<div class="space-y-8 animate-fade-in">
        <div class="bg-white p-6 rounded-2xl shadow-sm border">
            <div class="flex flex-col md:flex-row md:items-center justify-between mb-6">
                <h2 class="text-xl font-semibold text-gray-800">All Events</h2>
                <div class="mt-4 md:mt-0 flex space-x-4">
                    <div class="relative">
                        <i data-lucide="search" class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4"></i>
                        <input type="text" id="event-search" placeholder="Search events..." class="pl-10 pr-4 py-2 border rounded-lg w-full md:w-64" value="${state.searchQuery}">
                    </div>
                    ${state.currentRole === 'faculty' || state.currentRole === 'admin' ? `
                    <button id="create-event-btn" class="flex items-center space-x-2 bg-indigo-600 text-white font-semibold px-4 py-2 rounded-lg hover:bg-indigo-700 smooth-transition">
                        <i data-lucide="plus-circle"></i>
                        <span>Create Event</span>
                    </button>
                    ` : ''}
                </div>
            </div>
            
            <div class="flex space-x-2 overflow-x-auto pb-2 mb-6">
                ${categories.map(cat => `
                    <button data-category="${cat.id}" class="category-filter flex-shrink-0 flex items-center space-x-2 px-4 py-2 rounded-lg smooth-transition ${state.eventFilter === cat.id ? 'bg-indigo-100 text-indigo-700' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}">
                        <i data-lucide="${cat.icon}" class="w-4 h-4"></i>
                        <span>${cat.name}</span>
                    </button>
                `).join('')}
            </div>
            
            ${filteredEvents.length > 0 ? `
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                ${filteredEvents.map(event => {
                    const eventStatus = getEventStatus(event);
                    const daysRemaining = getDaysRemaining(event.date);
                    
                    return `
                    <div class="event-card ${event.category} p-6 rounded-2xl shadow-sm border smooth-transition card-hover">
                        <div class="flex justify-between items-start mb-4">
                            <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getCategoryColor(event.category)}">
                                <i data-lucide="${getCategoryIcon(event.category)}" class="w-3 h-3 mr-1"></i>
                                ${event.category.charAt(0).toUpperCase() + event.category.slice(1)}
                            </span>
                            <span class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                                eventStatus === 'upcoming' ? 'bg-blue-100 text-blue-800' : 
                                eventStatus === 'ongoing' ? 'bg-green-100 text-green-800 pulse-live' : 
                                'bg-gray-100 text-gray-800'
                            }">
                                ${eventStatus === 'upcoming' ? `${daysRemaining} days left` : 
                                 eventStatus === 'ongoing' ? 'LIVE' : 'Completed'}
                            </span>
                        </div>
                        
                        <img src="${event.image}" alt="${event.title}" class="w-full h-40 object-cover rounded-lg mb-4">
                        
                        <h3 class="font-bold text-lg text-gray-800 mb-2">${event.title}</h3>
                        <p class="text-sm text-gray-600 mb-4 line-clamp-2">${event.description}</p>
                        
                        <div class="space-y-2 mb-4">
                            <div class="flex items-center text-sm text-gray-500">
                                <i data-lucide="calendar" class="w-4 h-4 mr-2"></i>
                                <span>${formatDate(event.date)}</span>
                            </div>
                            <div class="flex items-center text-sm text-gray-500">
                                <i data-lucide="map-pin" class="w-4 h-4 mr-2"></i>
                                <span>${event.location}</span>
                            </div>
                            <div class="flex items-center text-sm text-gray-500">
                                <i data-lucide="users" class="w-4 h-4 mr-2"></i>
                                <span>${event.registered} / ${event.capacity} registered</span>
                            </div>
                        </div>
                        
                        <div class="flex space-x-2">
                            <button data-event-id="${event.id}" class="view-event-details-btn flex-1 bg-indigo-600 text-white font-semibold py-2 rounded-lg hover:bg-indigo-700 smooth-transition">
                                View Details
                            </button>
                            ${eventStatus !== 'completed' ? `
                            <button data-event-id="${event.id}" class="add-to-calendar-btn p-2 border rounded-lg text-gray-600 hover:bg-gray-100 smooth-transition" title="Add to Calendar">
                                <i data-lucide="calendar-plus"></i>
                            </button>
                            ` : ''}
                        </div>
                    </div>
                    `;
                }).join('')}
            </div>
            ` : `
            <div class="text-center py-12">
                <i data-lucide="calendar-x" class="w-16 h-16 text-gray-300 mx-auto mb-4"></i>
                <h3 class="text-lg font-medium text-gray-700">No events found</h3>
                <p class="text-gray-500 mt-1">Try adjusting your search or filter criteria</p>
            </div>
            `}
        </div>
    </div>`;
};

// My Events View
const MyEventsView = () => {
    const registeredEvents = state.events.filter(e => e.isRegistered);
    const upcomingEvents = registeredEvents.filter(e => getEventStatus(e) === 'upcoming');
    const ongoingEvents = registeredEvents.filter(e => getEventStatus(e) === 'ongoing');
    const pastEvents = registeredEvents.filter(e => getEventStatus(e) === 'completed');
    
    return `<div class="space-y-8 animate-fade-in">
        <div class="bg-white p-6 rounded-2xl shadow-sm border">
            <h2 class="text-xl font-semibold text-gray-800 mb-6">My Events</h2>
            
            ${upcomingEvents.length > 0 ? `
            <div class="mb-8">
                <h3 class="text-lg font-semibold text-gray-700 mb-4 flex items-center">
                    <i data-lucide="clock" class="mr-2 text-blue-500"></i>Upcoming Events
                </h3>
                <div class="space-y-4">
                    ${upcomingEvents.map(event => `
                    <div class="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 smooth-transition">
                        <div class="flex items-center space-x-4">
                            <div class="flex-shrink-0 w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                                <i data-lucide="${getCategoryIcon(event.category)}" class="text-indigo-600"></i>
                            </div>
                            <div>
                                <h3 class="font-semibold text-gray-800">${event.title}</h3>
                                <p class="text-sm text-gray-500">${formatDate(event.date)} • ${event.location}</p>
                            </div>
                        </div>
                        <div class="flex items-center space-x-2">
                            <span class="text-xs font-medium px-2 py-1 rounded-full bg-blue-100 text-blue-800">
                                ${getDaysRemaining(event.date)} days left
                            </span>
                            <button data-event-id="${event.id}" class="view-event-details-btn text-indigo-600 hover:text-indigo-800 smooth-transition">
                                <i data-lucide="chevron-right"></i>
                            </button>
                        </div>
                    </div>
                    `).join('')}
                </div>
            </div>
            ` : ''}
            
            ${ongoingEvents.length > 0 ? `
            <div class="mb-8">
                <h3 class="text-lg font-semibold text-gray-700 mb-4 flex items-center">
                    <i data-lucide="zap" class="mr-2 text-green-500"></i>Live Events
                </h3>
                <div class="space-y-4">
                    ${ongoingEvents.map(event => `
                    <div class="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 smooth-transition">
                        <div class="flex items-center space-x-4">
                            <div class="flex-shrink-0 w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                                <i data-lucide="${getCategoryIcon(event.category)}" class="text-green-600"></i>
                            </div>
                            <div>
                                <h3 class="font-semibold text-gray-800">${event.title}</h3>
                                <p class="text-sm text-gray-500">${formatDate(event.date)} • ${event.location}</p>
                            </div>
                        </div>
                        <div class="flex items-center space-x-2">
                            <span class="text-xs font-medium px-2 py-1 rounded-full bg-green-100 text-green-800 pulse-live">
                                LIVE NOW
                            </span>
                            <button data-event-id="${event.id}" class="view-event-details-btn text-indigo-600 hover:text-indigo-800 smooth-transition">
                                <i data-lucide="chevron-right"></i>
                            </button>
                        </div>
                    </div>
                    `).join('')}
                </div>
            </div>
            ` : ''}
            
            ${pastEvents.length > 0 ? `
            <div>
                <h3 class="text-lg font-semibold text-gray-700 mb-4 flex items-center">
                    <i data-lucide="check-circle" class="mr-2 text-gray-500"></i>Past Events
                </h3>
                <div class="space-y-4">
                    ${pastEvents.map(event => `
                    <div class="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 smooth-transition">
                        <div class="flex items-center space-x-4">
                            <div class="flex-shrink-0 w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                                <i data-lucide="${getCategoryIcon(event.category)}" class="text-gray-600"></i>
                            </div>
                            <div>
                                <h3 class="font-semibold text-gray-800">${event.title}</h3>
                                <p class="text-sm text-gray-500">${formatDate(event.date)} • ${event.location}</p>
                            </div>
                        </div>
                        <div class="flex items-center space-x-2">
                            <span class="text-xs font-medium px-2 py-1 rounded-full bg-gray-100 text-gray-800">
                                Completed
                            </span>
                            <button data-event-id="${event.id}" class="view-event-details-btn text-indigo-600 hover:text-indigo-800 smooth-transition">
                                <i data-lucide="chevron-right"></i>
                            </button>
                        </div>
                    </div>
                    `).join('')}
                </div>
            </div>
            ` : `
            ${registeredEvents.length === 0 ? `
            <div class="text-center py-12">
                <i data-lucide="calendar" class="w-16 h-16 text-gray-300 mx-auto mb-4"></i>
                <h3 class="text-lg font-medium text-gray-700">No registered events</h3>
                <p class="text-gray-500 mt-1">Browse events and register to see them here</p>
                <button data-view="All Events" class="nav-button mt-4 inline-flex items-center px-4 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 smooth-transition">
                    <i data-lucide="calendar" class="w-4 h-4 mr-2"></i>
                    Browse Events
                </button>
            </div>
            ` : ''}
            `}
        </div>
    </div>`;
};

// Suggest Topics View
const SuggestTopicsView = () => {
    const userSuggestions = state.topicSuggestions.filter(s => s.submittedBy === state.studentData.name);
    
    return `<div class="space-y-8 animate-fade-in">
        <div class="bg-white p-6 rounded-2xl shadow-sm border">
            <h2 class="text-xl font-semibold text-gray-800 mb-6">Suggest Event Topics</h2>
            
            <div class="mb-8">
                <h3 class="text-lg font-semibold text-gray-700 mb-4">Submit a New Suggestion</h3>
                <form id="suggestion-form" class="space-y-4">
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Event Title</label>
                        <input type="text" name="title" class="w-full p-3 border rounded-lg" placeholder="Enter a catchy title for your event idea" required>
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Description</label>
                        <textarea name="description" rows="3" class="w-full p-3 border rounded-lg" placeholder="Describe your event idea in detail" required></textarea>
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Category</label>
                        <select name="category" class="w-full p-3 border rounded-lg" required>
                            <option value="">Select a category</option>
                            <option value="tech">Technology</option>
                            <option value="cultural">Cultural</option>
                            <option value="sports">Sports</option>
                            <option value="academic">Academic</option>
                            <option value="workshop">Workshop</option>
                        </select>
                    </div>
                    <div>
                        <button type="submit" class="w-full bg-indigo-600 text-white font-semibold py-3 rounded-lg hover:bg-indigo-700 smooth-transition">Submit Suggestion</button>
                    </div>
                </form>
            </div>
            
            <div class="mb-8">
                <h3 class="text-lg font-semibold text-gray-700 mb-4">Community Suggestions</h3>
                ${state.topicSuggestions.length > 0 ? `
                <div class="space-y-4">
                    ${state.topicSuggestions.map(suggestion => `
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
                            </div>
                            <div class="flex items-center space-x-2">
                                <button data-suggestion-id="${suggestion.id}" class="vote-suggestion-btn flex items-center space-x-1 px-3 py-1 border rounded-lg text-gray-600 hover:bg-gray-100 smooth-transition">
                                    <i data-lucide="thumbs-up" class="w-4 h-4"></i>
                                    <span>${suggestion.votes}</span>
                                </button>
                                <span class="text-xs font-medium px-2 py-1 rounded-full ${
                                    suggestion.status === 'approved' ? 'bg-green-100 text-green-800' : 
                                    suggestion.status === 'rejected' ? 'bg-red-100 text-red-800' : 
                                    'bg-yellow-100 text-yellow-800'
                                }">
                                    ${suggestion.status === 'approved' ? 'Approved' : 
                                     suggestion.status === 'rejected' ? 'Rejected' : 
                                     'Under Review'}
                                </span>
                            </div>
                        </div>
                    </div>
                    `).join('')}
                </div>
                ` : `
                <div class="text-center py-8">
                    <i data-lucide="lightbulb" class="w-12 h-12 text-gray-300 mx-auto mb-3"></i>
                    <p class="text-gray-500">No suggestions yet. Be the first to submit one!</p>
                </div>
                `}
            </div>
            
            ${userSuggestions.length > 0 ? `
            <div>
                <h3 class="text-lg font-semibold text-gray-700 mb-4">My Suggestions</h3>
                <div class="space-y-4">
                    ${userSuggestions.map(suggestion => `
                    <div class="p-4 border rounded-lg bg-gray-50">
                        <div class="flex justify-between items-start mb-2">
                            <h4 class="font-semibold text-gray-800">${suggestion.title}</h4>
                            <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getCategoryColor(suggestion.category)}">
                                ${suggestion.category.charAt(0).toUpperCase() + suggestion.category.slice(1)}
                            </span>
                        </div>
                        <p class="text-sm text-gray-600 mb-3">${suggestion.description}</p>
                        <div class="flex justify-between items-center">
                            <div class="text-sm text-gray-500">
                                <span class="flex items-center">
                                    <i data-lucide="thumbs-up" class="w-4 h-4 mr-1"></i>
                                    ${suggestion.votes} votes
                                </span>
                            </div>
                            <span class="text-xs font-medium px-2 py-1 rounded-full ${
                                suggestion.status === 'approved' ? 'bg-green-100 text-green-800' : 
                                suggestion.status === 'rejected' ? 'bg-red-100 text-red-800' : 
                                'bg-yellow-100 text-yellow-800'
                            }">
                                ${suggestion.status === 'approved' ? 'Approved' : 
                                 suggestion.status === 'rejected' ? 'Rejected' : 
                                 'Under Review'}
                            </span>
                        </div>
                    </div>
                    `).join('')}
                </div>
            </div>
            ` : ''}
        </div>
    </div>`;
};

// Student Profile View
const StudentProfile = () => {
    const profile = state.studentData.profile;
    return `<div class="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade-in">
        <div class="lg:col-span-2 space-y-6">
            <div class="bg-white p-6 rounded-lg shadow-sm border">
                <div class="flex flex-col sm:flex-row items-start justify-between">
                    <div class="flex items-center space-x-6">
                        <img src="${profile.profilePicUrl}" alt="${profile.name}" class="w-24 h-24 rounded-full border-4 border-white shadow-md"/>
                        <div>
                            <h1 class="text-2xl font-bold text-gray-800">${profile.name}</h1>
                            <p class="text-gray-600">${profile.headline}</p>
                            <p class="text-sm text-gray-400 mt-1">${profile.department} • ${profile.year}</p>
                        </div>
                    </div>
                    <button id="edit-profile-btn" class="flex items-center space-x-2 border border-gray-300 text-gray-700 font-semibold px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors text-sm mt-4 sm:mt-0">
                        <i data-lucide="edit" class="w-4 h-4"></i>
                        <span>Edit Profile</span>
                    </button>
                </div>
            </div>
            <div class="bg-white p-6 rounded-lg shadow-sm border">
                <h2 class="text-xl font-semibold text-gray-800 mb-2">About</h2>
                <p class="text-gray-600 whitespace-pre-wrap">${profile.about}</p>
            </div>
        </div>
        <div class="space-y-6">
            <div class="bg-white p-6 rounded-lg shadow-sm border">
                <h2 class="text-xl font-semibold text-gray-800 mb-4">Interests</h2>
                <div class="flex flex-wrap gap-2">
                    ${profile.interests.map(interest => `<span class="bg-gray-200 text-gray-800 text-sm font-medium px-3 py-1 rounded-full">${interest}</span>`).join('')}
                </div>
            </div>
            <div class="bg-white p-6 rounded-lg shadow-sm border">
                <h2 class="text-xl font-semibold text-gray-800 mb-4">Notification Preferences</h2>
                <div class="space-y-3">
                    <div class="flex items-center justify-between">
                        <span class="text-gray-700">Event Reminders</span>
                        <label class="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" class="sr-only peer" checked>
                            <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                        </label>
                    </div>
                    <div class="flex items-center justify-between">
                        <span class="text-gray-700">New Events</span>
                        <label class="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" class="sr-only peer" checked>
                            <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                        </label>
                    </div>
                    <div class="flex items-center justify-between">
                        <span class="text-gray-700">Topic Suggestions Updates</span>
                        <label class="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" class="sr-only peer">
                            <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                        </label>
                    </div>
                </div>
            </div>
        </div>
    </div>`;
};