import { Button, Icon, lightColors, Text } from '@rneui/themed';
import { createRef, forwardRef, useImperativeHandle, useRef, useState } from 'react';
import { Vibration, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, {
    SlideInDown,
    SlideInUp,
    SlideOutDown,
    SlideOutUp,
} from 'react-native-reanimated';

interface AlertPopupShowProps {
    title: string;
    message: string;
    withTimeout?: boolean;
    timeout?: number;
    type?: 'success' | 'error' | 'warning' | 'info' | '';
    id?: string;
}

export interface AlertPopupProps {
    show: ({ title, message, withTimeout, timeout, type, id }: AlertPopupShowProps) => void;
}

export const alertPopupRef = createRef<AlertPopupProps>();

export const AlertPopup = forwardRef((_, ref) => {
    const [show, setShow] = useState(false);
    const [title, setTitle] = useState('');
    const [message, setMessage] = useState('');
    const [type, setType] = useState<'success' | 'error' | 'warning' | 'info' | ''>('');
    const [id, setId] = useState('');
    const timeoutRef = useRef<NodeJS.Timeout | null>(null);

    const [errorIDMap, setErrorIDMap] = useState<Record<string, string>>({});

    const insets = useSafeAreaInsets();

    const handleShow = ({
        title,
        message,
        withTimeout,
        timeout = 1000,
        type = 'info',
        id = '',
    }: AlertPopupShowProps) => {
        if (errorIDMap?.[id]) {
            return;
        }
        setTitle(title);
        setMessage(message);
        setType(type);
        setId(id);
        setShow(true);

        if (type === 'error') {
            Vibration.vibrate(100);
        }

        if (withTimeout) {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
            timeoutRef.current = setTimeout(() => {
                setShow(false);
            }, timeout);
        }
    };

    const getBackgroundColor = () => {
        switch (type) {
            case 'success':
                return lightColors.success;
            case 'error':
                return lightColors.error;
            case 'warning':
                return lightColors.warning;
            case 'info':
                return lightColors.primary;
        }
    };

    useImperativeHandle(ref, () => ({
        show: handleShow,
    }));

    const handleClose = (id?: string) => {
        setShow(false);
        if (id) {
            errorIDMap[id] = message;
        }
    };

    if (!show) return null;

    return (
        <Animated.View
            entering={SlideInUp.duration(500)}
            exiting={SlideOutUp.duration(500)}
            style={{
                position: 'absolute',
                top: 0,
                alignItems: 'center',
                backgroundColor: getBackgroundColor(),
                width: '100%',
                zIndex: 3000,
                borderBottomLeftRadius: 20,
                borderBottomRightRadius: 20,
                paddingVertical: 10,
                paddingHorizontal: 10,
                flexDirection: 'row',
                justifyContent: 'space-between',
            }}>
            <View
                style={{
                    marginTop: insets.top,
                    padding: 10,
                }}>
                <Text
                    style={{
                        fontSize: 18,
                        fontWeight: '600',
                        color: 'white',
                    }}>
                    {title}
                </Text>
                {message && (
                    <Text
                        style={{
                            fontSize: 14,
                            color: 'white',
                            maxWidth: 300,
                        }}>
                        {message}
                    </Text>
                )}
            </View>
            <Button
                containerStyle={{
                    padding: 10,
                    flex: 1,
                    flexDirection: 'column',
                    alignItems: 'flex-end',
                    alignSelf: 'center',
                }}
                buttonStyle={{
                    backgroundColor: 'white',
                    borderRadius: 10,
                }}
                titleStyle={{
                    color: lightColors.primary,
                }}
                onPress={() => handleClose(id)}>
                <Icon name="close" size={18} color={getBackgroundColor()} />
            </Button>
        </Animated.View>
    );
});
