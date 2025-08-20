import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    container: {
        marginVertical: 16,
        marginHorizontal: 12,
        backgroundColor: '#fff',
        borderRadius: 12,
        overflow: 'hidden',
        elevation: 2,
    },
    title: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
    },
    shareHoldingPatternContainer: {
        flexDirection: 'row',
        paddingVertical: 8,
        paddingHorizontal: 8,
        gap: 8,
    },
    dateChip: {
        marginHorizontal: 4,
    },
    shareHoldingPatternItemContainer: {
        paddingHorizontal: 12,
        paddingBottom: 16,
    },
    shareHoldingPatternItem: {
        marginVertical: 8,
    },
    shareHoldingPatternItemContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 4,
    },
    shareHoldingPatternItemText: {
        fontSize: 14,
        fontWeight: '500',
        color: '#444',
    },
    shareHoldingPatternItemBadge: {
        paddingHorizontal: 8,
        height: 24,
        borderRadius: 12,
    },
    shareHoldingPatternItemBarContainer: {
        flexDirection: 'row',
        height: 8,
        borderRadius: 4,
        overflow: 'hidden',
        backgroundColor: '#e0e0e0',
    },
    shareHoldingPatternItemBar: {
        backgroundColor: '#007bff',
        borderTopLeftRadius: 4,
        borderBottomLeftRadius: 4,
    },
    shareHoldingPatternItemBarEmpty: {
        backgroundColor: '#e0e0e0',
    },
});
