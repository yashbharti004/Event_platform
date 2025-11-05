const mockData = {
    student: {
        name: "Priya Sharma",
        id: 101,
        profile: {
            name: "Priya Sharma",
            headline: "Computer Science Student | Event Enthusiast",
            profilePicUrl: "https://placehold.co/128x128/E0E7FF/4F46E5?text=PS",
            about: "I'm passionate about technology events and cultural activities. Always looking for opportunities to learn and network.",
            interests: ["Technology", "Coding", "Music", "Dance", "Sports"],
            department: "Computer Science",
            year: "3rd Year"
        }
    },
    faculty: {
        name: "Dr. Ramesh Gupta",
        department: "Computer Science",
        role: "Faculty Coordinator",
        managedEvents: [1, 3, 5] // Event IDs this faculty manages
    },
    admin: {
        name: "Dr. Anjali Mehta",
        role: "Event Administrator"
    },
    events: [
        {
            id: 1,
            title: "Annual Tech Fest",
            description: "The biggest technology festival of the year with coding competitions, workshops, and tech talks.",
            category: "tech",
            date: "2025-11-15T09:00:00",
            endDate: "2025-11-17T18:00:00",
            location: "Main Auditorium & CS Department",
            organizer: "Computer Science Department",
            capacity: 500,
            registered: 342,
            image: "https://placehold.co/600x400/3B82F6/FFFFFF?text=Tech+Fest",
            status: "upcoming",
            tags: ["coding", "workshops", "competitions"],
            registrationDeadline: "2025-11-10T23:59:00",
            isRegistered: true,
            reminders: ["2025-11-14T09:00:00", "2025-11-15T08:00:00"],
            facultyCoordinator: "Dr. Ramesh Gupta",
            participants: [
                { id: 101, name: "Priya Sharma", email: "priya.sharma@gec.ac.in", department: "Computer Science", checkIn: null },
                { id: 102, name: "Rohan Mehra", email: "rohan.mehra@gec.ac.in", department: "Computer Science", checkIn: null },
                { id: 103, name: "Aarav Kumar", email: "aarav.kumar@gec.ac.in", department: "IT", checkIn: "2025-11-15T09:15:00" }
            ]
        },
        // ... more events (truncated for brevity)
    ],
    topicSuggestions: [
        {
            id: 1,
            title: "Blockchain Development Workshop",
            description: "Learn the fundamentals of blockchain technology and smart contract development.",
            category: "tech",
            votes: 42,
            submittedBy: "Aarav Sharma",
            status: "under_review",
            submittedOn: "2025-10-10T14:30:00"
        },
        // ... more suggestions (truncated for brevity)
    ],
    users: [
        { id: 101, name: "Priya Sharma", email: "priya.sharma@gec.ac.in", department: "Computer Science", role: "student", status: "active" },
        // ... more users (truncated for brevity)
    ],
    notifications: [
        {
            id: 1,
            text: "Reminder: Tech Fest starts tomorrow at 9 AM",
            timestamp: "2025-11-14T09:00:00",
            read: false,
            type: "reminder"
        },
        // ... more notifications (truncated for brevity)
    ]
};