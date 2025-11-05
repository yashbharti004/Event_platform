// App Shell Component
const AppShell = (content) => `
    <div class="relative min-h-screen lg:flex">
        ${Sidebar()}
        <div id="main-content" class="flex-1 flex flex-col overflow-hidden smooth-transition ${state.isSidebarOpen ? 'lg:ml-64' : ''}">
            ${Header()}
            <main class="p-4 sm:p-6 lg:p-8 flex-1 overflow-y-auto">${content}</main>
        </div>
        <div id="mobile-overlay" class="fixed inset-0 bg-black/30 z-30 lg:hidden ${state.isSidebarOpen ? '' : 'hidden'}"></div>
    </div>
`;

// Sidebar Component
const Sidebar = () => {
    const navItems = {
        student: [ 
            { icon: 'layout-dashboard', label: 'Dashboard' }, 
            { icon: 'calendar', label: 'All Events' }, 
            { icon: 'user-check', label: 'My Events' }, 
            { icon: 'lightbulb', label: 'Suggest Topics' },
            { icon: 'user', label: 'Profile' }
        ],
        faculty: [ 
            { icon: 'layout-dashboard', label: 'Dashboard' }, 
            { icon: 'calendar', label: 'Event Management' }, 
            { icon: 'users', label: 'Participant Management' },
            { icon: 'bar-chart-3', label: 'Analytics' }
        ],
        admin: [ 
            { icon: 'layout-dashboard', label: 'Dashboard' }, 
            { icon: 'calendar', label: 'Event Management' }, 
            { icon: 'lightbulb', label: 'Topic Suggestions' },
            { icon: 'users', label: 'User Management' },
            { icon: 'bar-chart-3', label: 'Analytics' }
        ],
    };
    const items = navItems[state.currentRole];
    return `<aside class="fixed inset-y-0 left-0 bg-white border-r border-gray-200 w-64 p-4 flex flex-col transform smooth-transition z-40 ${state.isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}">
        <div class="text-2xl font-bold text-indigo-600 mb-8 px-2">Campus Event Hub</div>
        <nav class="flex-1 space-y-2">${items.map(item => `<button data-view="${item.label}" class="nav-button w-full flex items-center px-4 py-2.5 font-medium rounded-lg smooth-transition text-left ${state.activeView === item.label ? 'bg-indigo-50 text-indigo-600' : 'text-gray-600 hover:bg-gray-100 hover:translate-x-1'}"><i data-lucide="${item.icon}"></i><span class="ml-4">${item.label}</span></button>`).join('')}</nav>
        <div class="mt-auto"><button id="logout-button" class="w-full flex items-center px-4 py-2.5 text-gray-600 font-medium rounded-lg hover:bg-gray-100 smooth-transition"><i data-lucide="log-out"></i><span class="ml-4">Logout</span></button></div>
        <div class="mt-4 p-2 border-t"><label for="role-switcher" class="block text-xs font-medium text-gray-500 mb-2">Demo Role Switcher</label><select id="role-switcher" class="w-full p-2 border rounded-md text-sm"><option value="student" ${state.currentRole === 'student' ? 'selected' : ''}>Student</option><option value="faculty" ${state.currentRole === 'faculty' ? 'selected' : ''}>Faculty</option><option value="admin" ${state.currentRole === 'admin' ? 'selected' : ''}>Admin</option></select></div>
    </aside>`;
};

// Header Component
const Header = () => {
    const roleData = {
        student: { name: mockData.student.name, detail: "Student" },
        faculty: { name: mockData.faculty.name, detail: "Faculty Coordinator" },
        admin: { name: mockData.admin.name, detail: "Event Administrator" },
    };
    const currentData = roleData[state.currentRole];
    const unreadCount = state.notifications.filter(n => !n.read).length;

    return `<header class="bg-white/80 backdrop-blur-lg sticky top-0 z-20 p-4 sm:p-6 border-b border-gray-200">
        <div class="flex items-center justify-between">
             <button id="menu-button" class="hamburger ${state.isSidebarOpen ? 'open' : ''}"><div class="hamburger-top"></div><div class="hamburger-middle"></div><div class="hamburger-bottom"></div></button>
            <h1 class="text-xl font-semibold text-gray-800 ml-4 sm:ml-0">${state.activeView}</h1>
            <div class="flex items-center space-x-4">
                <div class="relative">
                    <button id="notification-bell" class="relative text-gray-600 hover:text-indigo-600 smooth-transition">
                        <i data-lucide="bell"></i>
                        ${unreadCount > 0 ? `<span class="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">${unreadCount}</span>` : ''}
                    </button>
                    <div id="notification-panel" class="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl border p-4 z-50 ${state.showNotifications ? 'animate-fade-in' : 'hidden'}">
                        <div class="flex justify-between items-center mb-2">
                            <h3 class="font-semibold">Notifications</h3>
                            <button id="mark-all-read" class="text-xs text-indigo-600 hover:underline">Mark all as read</button>
                        </div>
                        <div class="max-h-96 overflow-y-auto divide-y">
                            ${state.notifications.length > 0 ? state.notifications.map(n => `
                                <div class="p-2 ${n.read ? 'opacity-60' : 'font-semibold'}">
                                    <p class="text-sm">${n.text}</p>
                                    <p class="text-xs text-gray-400 mt-1">${new Date(n.timestamp).toLocaleString()}</p>
                                </div>
                            `).join('') : '<p class="text-sm text-gray-500 text-center py-4">No new notifications.</p>'}
                        </div>
                    </div>
                </div>
                <div class="w-10 h-10 rounded-full bg-indigo-500 text-white flex items-center justify-center font-bold text-lg">${currentData.name.charAt(0)}</div>
                <div class="hidden md:block"><p class="font-semibold text-gray-800 text-sm">${currentData.name}</p><p class="text-xs text-gray-500">${currentData.detail}</p></div>
            </div>
        </div>
    </header>`;
};

// Login Page Component
const LoginPage = () => `<div class="w-full flex items-center justify-center min-h-screen p-4">
        <div class="w-full max-w-md p-8 space-y-8 bg-white rounded-2xl shadow-lg border animate-fade-in">
            <div class="text-center"><h1 class="text-3xl font-bold text-indigo-600">Campus Event Hub</h1><p class="mt-2 text-gray-500">Sign in to access your dashboard</p></div>
            <form id="login-form" class="space-y-6">
                <div><label class="text-sm font-medium text-gray-700">I am a...</label><select id="login-role-select" class="w-full p-3 mt-1 border rounded-lg"><option value="student">Student</option><option value="faculty">Faculty</option><option value="admin">Admin</option></select></div>
                <div><button type="submit" class="w-full py-3 font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 smooth-transition">Login</button></div>
            </form>
        </div>
    </div>`;

// Event Details Modal Component
const EventDetailsModal = (event) => {
    const eventStatus = getEventStatus(event);
    const daysRemaining = getDaysRemaining(event.date);
    const registrationClosed = new Date() > new Date(event.registrationDeadline);
    
    return `<div id="modal-overlay" class="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <div class="bg-white rounded-2xl shadow-xl w-full max-w-4xl p-6 sm:p-8 m-4 animate-fade-in max-h-[90vh] overflow-y-auto">
            <div class="flex justify-between items-start mb-6">
                <div>
                    <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getCategoryColor(event.category)} mb-2">
                        <i data-lucide="${getCategoryIcon(event.category)}" class="w-3 h-3 mr-1"></i>
                        ${event.category.charAt(0).toUpperCase() + event.category.slice(1)}
                    </span>
                    <h2 class="text-2xl font-bold text-gray-800">${event.title}</h2>
                    <div class="flex items-center flex-wrap gap-x-4 text-sm text-gray-500 mt-2">
                        <span class="flex items-center gap-x-1"><i data-lucide="calendar" class="w-4 h-4"></i> ${formatDate(event.date)}</span>
                        <span class="flex items-center gap-x-1"><i data-lucide="map-pin" class="w-4 h-4"></i> ${event.location}</span>
                        <span class="flex items-center gap-x-1"><i data-lucide="users" class="w-4 h-4"></i> ${event.registered} / ${event.capacity} registered</span>
                    </div>
                </div>
                <button id="close-modal-btn" class="text-gray-400 hover:text-gray-600"><i data-lucide="x"></i></button>
            </div>
            
            <img src="${event.image}" alt="${event.title}" class="w-full h-64 object-cover rounded-lg mb-6">
            
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div class="lg:col-span-2">
                    <h3 class="text-lg font-semibold text-gray-800 mb-3">About this Event</h3>
                    <p class="text-gray-600 mb-6">${event.description}</p>
                    
                    <h3 class="text-lg font-semibold text-gray-800 mb-3">Event Tags</h3>
                    <div class="flex flex-wrap gap-2 mb-6">
                        ${event.tags.map(tag => `<span class="bg-gray-100 text-gray-800 text-xs font-medium px-2.5 py-0.5 rounded-full">${tag}</span>`).join('')}
                    </div>
                    
                    <h3 class="text-lg font-semibold text-gray-800 mb-3">Organizer</h3>
                    <p class="text-gray-600">${event.organizer}</p>
                </div>
                
                <div class="space-y-4">
                    <div class="bg-gray-50 p-4 rounded-lg border">
                        <h4 class="font-semibold text-gray-800 mb-2">Event Status</h4>
                        <div class="flex items-center">
                            <span class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                                eventStatus === 'upcoming' ? 'bg-blue-100 text-blue-800' : 
                                eventStatus === 'ongoing' ? 'bg-green-100 text-green-800' : 
                                'bg-gray-100 text-gray-800'
                            }">
                                ${eventStatus === 'upcoming' ? `Starts in ${daysRemaining} days` : 
                                 eventStatus === 'ongoing' ? 'Happening Now' : 
                                 'Event Completed'}
                            </span>
                        </div>
                    </div>
                    
                    ${eventStatus !== 'completed' ? `
                    <div class="bg-gray-50 p-4 rounded-lg border">
                        <h4 class="font-semibold text-gray-800 mb-2">Registration</h4>
                        ${registrationClosed ? `
                        <p class="text-sm text-red-600 mb-2">Registration closed on ${formatDate(event.registrationDeadline)}</p>
                        ` : `
                        <p class="text-sm text-gray-600 mb-2">Register before ${formatDate(event.registrationDeadline)}</p>
                        `}
                        
                        ${event.isRegistered ? `
                        <div class="space-y-2">
                            <button class="w-full bg-green-100 text-green-800 font-semibold py-2 rounded-lg cursor-default">
                                <i data-lucide="check-circle" class="w-4 h-4 inline mr-1"></i> Registered
                            </button>
                            <button data-event-id="${event.id}" class="w-full bg-red-100 text-red-800 font-semibold py-2 rounded-lg hover:bg-red-200 smooth-transition cancel-registration-btn">
                                Cancel Registration
                            </button>
                        </div>
                        ` : `
                        <button data-event-id="${event.id}" class="w-full bg-indigo-600 text-white font-semibold py-2 rounded-lg hover:bg-indigo-700 smooth-transition register-event-btn" ${registrationClosed || event.registered >= event.capacity ? 'disabled' : ''}>
                            ${registrationClosed ? 'Registration Closed' : 
                              event.registered >= event.capacity ? 'Event Full' : 
                              'Register for Event'}
                        </button>
                        `}
                    </div>
                    ` : ''}
                    
                    <div class="bg-gray-50 p-4 rounded-lg border">
                        <h4 class="font-semibold text-gray-800 mb-2">Add to Calendar</h4>
                        <button data-event-id="${event.id}" class="w-full flex items-center justify-center space-x-2 bg-white border border-gray-300 text-gray-700 font-semibold py-2 rounded-lg hover:bg-gray-50 smooth-transition add-to-calendar-btn">
                            <i data-lucide="calendar-plus" class="w-4 h-4"></i>
                            <span>Download .ics file</span>
                        </button>
                    </div>
                    
                    ${event.reminders.length > 0 && event.isRegistered ? `
                    <div class="bg-gray-50 p-4 rounded-lg border">
                        <h4 class="font-semibold text-gray-800 mb-2">Reminders</h4>
                        <p class="text-sm text-gray-600">You'll receive reminders before the event:</p>
                        <ul class="text-sm text-gray-600 mt-1 space-y-1">
                            ${event.reminders.map(reminder => `<li>• ${formatDate(reminder)}</li>`).join('')}
                        </ul>
                    </div>
                    ` : ''}
                </div>
            </div>
        </div>
    </div>`;
};

// Form Modal Component
const FormModal = (title, formContent, handleSubmit) => {
    const modalId = 'form-modal-container';
    const modalHTML = `<div id="${modalId}" class="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 p-4"><div class="bg-white rounded-2xl shadow-xl w-full max-w-2xl p-6 sm:p-8 animate-fade-in max-h-[90vh] overflow-y-auto"><div class="flex justify-between items-center mb-6"><h2 class="text-2xl font-bold text-gray-800">${title}</h2><button class="close-modal-btn text-gray-400 hover:text-gray-600"><i data-lucide="x"></i></button></div><form id="generic-form" class="space-y-4">${formContent}<div class="flex justify-end space-x-4 pt-4"><button type="button" class="close-modal-btn px-6 py-2 rounded-lg bg-gray-100 hover:bg-gray-200">Cancel</button><button type="submit" class="px-6 py-2 rounded-lg text-white bg-indigo-600 hover:bg-indigo-700">Save Changes</button></div></form></div></div>`;
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    lucide.createIcons();
    const closeModal = () => document.getElementById(modalId)?.remove();
    document.querySelectorAll('.close-modal-btn').forEach(btn => btn.addEventListener('click', closeModal));
    document.getElementById('generic-form').addEventListener('submit', (e) => { e.preventDefault(); handleSubmit(new FormData(e.target)); closeModal(); });
};