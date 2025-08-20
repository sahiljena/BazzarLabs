import { View, FlatList, ActivityIndicator } from 'react-native';
import React, { useEffect, useState } from 'react';
import { Icon, Image, ListItem, SearchBar } from '@rneui/base';
import { useSearch } from '@/hooks/use-search';
import { router } from 'expo-router';
import { ScreenHeader } from '@/components/screen-header';
import { alertPopupRef } from '@/components/alert-popup';
import { Text } from '@rneui/themed';

export const ExploreModule = () => {
    const [search, setSearch] = useState('');
    const [result, setResult] = useState<any[]>([]);
    const { search: searchStock, isLoading } = useSearch();
    const handleSearch = async (text: string) => {
        setSearch(text);
        const result = await searchStock(text);
        setResult(result);
    };
    return (
        <View style={{ backgroundColor: 'white', flex: 1 }}>
            <ScreenHeader title="Explore Equities" />
            <SearchBar
                inputContainerStyle={{ backgroundColor: 'white' }}
                lightTheme
                value={search}
                onChangeText={handleSearch}
                showLoading={isLoading}
                placeholder="Search for a stock"
            />

            {result?.length === 0 && (
                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                    <Text>{search?.length > 2 ? 'No results found' : 'Search for a stock'}</Text>
                </View>
            )}

            <FlatList
                data={result}
                renderItem={({ item }) => (
                    <ListItem onPress={() => router.push(`/symbol/${item.symbol}`)}>
                        <Image
                            source={{
                                uri: `https://ui-avatars.com/api/?name=${item.symbol_info}&rounded=true&background=random`,
                            }}
                            style={{ width: 40, height: 40 }}
                            PlaceholderContent={<ActivityIndicator />}
                        />
                        <ListItem.Content>
                            <ListItem.Title>{item.symbol_info}</ListItem.Title>
                        </ListItem.Content>
                        <ListItem.Chevron />
                    </ListItem>
                )}
            />
        </View>
    );
};
