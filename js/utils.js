// Initialize Lucide icons
lucide.createIcons();

// Utility functions
const formatDate = (dateString) => {
    const options = { 
        weekday: 'short', 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    return new Date(dateString).toLocaleDateString('en-US', options);
};

const formatTime = (dateString) => {
    return new Date(dateString).toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit' 
    });
};

const getDaysRemaining = (dateString) => {
    const eventDate = new Date(dateString);
    const today = new Date();
    const diffTime = eventDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
};

const getEventStatus = (event) => {
    const now = new Date();
    const startDate = new Date(event.date);
    const endDate = new Date(event.endDate);
    
    if (now < startDate) return 'upcoming';
    if (now >= startDate && now <= endDate) return 'ongoing';
    return 'completed';
};

const getCategoryColor = (category) => {
    const colors = {
        tech: 'bg-blue-100 text-blue-800',
        cultural: 'bg-purple-100 text-purple-800',
        sports: 'bg-green-100 text-green-800',
        academic: 'bg-yellow-100 text-yellow-800',
        workshop: 'bg-pink-100 text-pink-800'
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
};

const getCategoryIcon = (category) => {
    const icons = {
        tech: 'cpu',
        cultural: 'music',
        sports: 'trophy',
        academic: 'graduation-cap',
        workshop: 'settings'
    };
    return icons[category] || 'calendar';
};

const showToast = (message, type = 'success') => {
    const toastContainer = document.getElementById('toast-container');
    const toast = document.createElement('div');
    const icon = type === 'success' ? `<i data-lucide="check-circle" class="text-green-500"></i>` : `<i data-lucide="alert-circle" class="text-red-500"></i>`;
    toast.className = `toast bg-white shadow-lg rounded-lg flex items-center p-4 border-l-4 ${type === 'success' ? 'border-green-500' : 'border-red-500'}`;
    toast.innerHTML = `${icon}<span class="ml-3 font-semibold text-gray-700">${message}</span>`;
    toastContainer.appendChild(toast);
    lucide.createIcons();
    setTimeout(() => toast.remove(), 3000);
};

const downloadICSFile = (event) => {
    const formatDate = (date) => {
        return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    }
    const startDate = new Date(event.date);
    const endDate = new Date(event.endDate);

    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//CampusEventHub//EN
BEGIN:VEVENT
UID:${event.id}@campuseventhub
DTSTAMP:${formatDate(new Date())}
DTSTART:${formatDate(startDate)}
DTEND:${formatDate(endDate)}
SUMMARY:${event.title}
DESCRIPTION:${event.description}
LOCATION:${event.location}
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsContent], {type: 'text/calendar'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${event.title.replace(/\s+/g, '_')}.ics`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("Calendar event added to your downloads.");
};

const downloadCSV = (data, filename) => {
    if (!data || data.length === 0) {
        alert('No data to download.');
        return;
    }
    const headers = Object.keys(data[0]);
    const csvRows = [
        headers.join(','),
        ...data.map(row => 
            headers.map(header => JSON.stringify(row[header], (key, value) => value === null ? '' : value)).join(',')
        )
    ];
    const csvString = csvRows.join('\n');
    const blob = new Blob([csvString], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('hidden', '');
    a.setAttribute('href', url);
    a.setAttribute('download', `${filename}.csv`);
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
};