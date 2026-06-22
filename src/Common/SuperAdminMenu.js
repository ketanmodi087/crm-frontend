const Menu = [
    {
        label: 'menu.dashboard',
        icon: 'dashboard',
        to: '/',
        key: "all"
    },
    {
        label: 'menu.user',
        icon: 'supervised_user_circle',
        hasChild: true,
        child: [
            {
                label: 'menu.list',
                icon: 'people_alt',
                to: '/admin/user_list',
                key: "user_list"
            },
            {
                label: 'menu.request',
                icon: 'playlist_add',
                to: '/admin/request_list',
                key: "user_request"
            }
        ]
    },
    {
        label: 'menu.plan',
        icon: 'bar_chart',
        to: '/admin/plan',
        key: "plan"
    },
    {
        label: 'menu.language',
        icon: 'language',
        to: '/admin/language',
        key: "language"
    },
    {
        label: 'menu.staff',
        icon: 'people',
        to: '/admin/staff',
        key: "staff"
    },
    {
        label: 'menu.masters',
        icon: 'library_books',
        to: '/admin/masters',
        key: "masters"
    },
    {
        label: 'menu.projects',
        icon: 'assignment',
        to: '/admin/projects',
        key: "project"
    },
];

export default Menu;