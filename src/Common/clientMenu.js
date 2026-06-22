const Menu = [
    {
        label: 'clienmenu.dashboard',
        icon: 'home',
        to: '/client/dashboard',
        parentKey: "basic",
        key: "access_to_the_dashboard",
        isAdmin: false
    },
    {
        label: 'clienmenu.project',
        icon: 'store',
        hasChild: true,
        child: [
            {
                label: 'clienmenu.add_project',
                icon: 'plus-circle',
                to: '/client/add_project',
                parentKey: "project_management",
                key: "create_project",
                isAdmin: false
            },
            {
                label: 'clienmenu.view_project',
                icon: 'circle-minus',
                parentKey: "basic",
                to: '/client/view_project',
                key: "project_list",
                isAdmin: false
            }
        ]
    },
    {
        label: 'clienmenu.campaign',
        icon: 'store',
        hasChild: true,
        child: [
            {
                label: 'clienmenu.add_campaign',
                icon: 'plus-circle',
                to: '/client/add_campaign',
                parentKey: "basic",
                key: "campaign_details_consultation",
                isAdmin: false
            },
            {
                label: 'clienmenu.view_campaign',
                icon: 'circle-minus',
                to: '/client/view_campaign',
                parentKey: "basic",
                key: "campaign_list",
                isAdmin: false
            }
        ]
    },
    {
        label: 'clienmenu.probing',
        icon: 'store',
        hasChild: true,
        child: [
            {
                label: 'clienmenu.add_probing',
                icon: 'plus-circle',
                to: '/client/add_probing',
                parentKey: "basic",
                key: "probing_details_consultation",
                isAdmin: false
            },
            {
                label: 'clienmenu.view_probing',
                icon: 'circle-minus',
                to: '/client/view_probing',
                parentKey: "basic",
                key: "probing_list",
                isAdmin: false
            }
        ]
    },
    {
        label: 'clienmenu.analysis',
        icon: 'store',
        hasChild: true,
        child: [
            {
                label: 'clienmenu.add_analysis',
                icon: 'plus-circle',
                to: '/client/add_analysis',
                parentKey: "basic",
                key: "analysis_consultation",
                isAdmin: false
            },
            {
                label: 'clienmenu.view_analysis',
                icon: 'circle-minus',
                to: '/client/view_analysis',
                parentKey: "basic",
                key: "analysis_consultation",
                isAdmin: false
            }
        ]
    },
    {
        label: 'clienmenu.work_room',
        icon: 'store',
        to: '/client/work_room',
        parentKey: "basic",
        key: "all",
        isAdmin: true
    },
    {
        label: 'clienmenu.profile',
        icon: 'user',
        to: '/client/profile',
        key: "all",
        isAdmin: true
    },
    {
        label: 'clienmenu.setting',
        icon: 'user',
        to: '/client/setting',
        parentKey: "basic",
        key: "all",
        isAdmin: true
    },
];

export default Menu;
