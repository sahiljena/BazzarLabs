import { router } from "expo-router";
export const useBottomNavBarOptions = () => {

    const options = [
        {
            label: 'Home',
            iconName: 'home',
            iconType: 'ionicon',
            onPress: () => {
                router.navigate('/');
            },
        },
        {
            label: 'Suggests',
            iconName: 'brain',
            iconType: 'material-community',
            onPress: () => {
                router.navigate('/brainstrom');
            },
        },
        {
            label: 'Search',
            iconName: 'search',
            iconType: 'ionicon',
            onPress: () => {
                router.navigate('/explore');
            },
        },
        {
            label: 'Portfolio',
            iconName: 'bar-graph',
            iconType: 'entypo',
            onPress: () => {
                router.navigate('/portfolio');
            },
        },
        {
            label: 'Profile',
            iconName: 'person',
            iconType: 'ionicon',
            onPress: () => {
                router.navigate('/profile');
            },
        },
    ];

    return { options};
};
