/* eslint-disable react-native/no-inline-styles */
/* eslint-disable prettier/prettier */
import React from 'react';
import {
  Text,
  TextInput,
  View,
} from 'react-native';

import {COLORS,SIZES,FONTS} from '../constants'



const InputComponent=({
    containerStyle,
    inputContainerStyle,
    placeholder,
    inputStyle,
    value="",
    prependComponent,
    appendComponent,
    onChange,
    onPress,
    editable,
    secureTextEntry,
    keyboardType="default",
    autoCompleteType="off",
    autoCapitalize="none",
    maxLength,
    placeholderTextColor="gray"
})=>{

    return(
        <View style={{...containerStyle}}>
            <View style={{
                flexDirection:'row',
                height:40,
                paddingHorizontal:12,
                borderRadius:6,
                alignItems:'center',
                backgroundColor:COLORS.periwinkle,
                ...inputContainerStyle
            }}>
                {prependComponent}
                <TextInput 
                    style={{
                        flex:1,
                        paddingVertical:5,
                        color:COLORS.dark,
                        ...FONTS.h3,
                        ...inputStyle
                    }}
                    value={value}
                    placeholder={placeholder}
                    placeholderTextColor={placeholderTextColor}
                    secureTextEntry={secureTextEntry}
                    keyboardType={keyboardType}
                    autoCompleteType={autoCompleteType}
                    autoCapitalize={autoCapitalize}
                    maxLength={maxLength}
                    onChangeText={(text)=>onChange(text)}
                    onPressIn={onPress}
                    editable={editable}
                />
                {appendComponent}
            </View>
        </View>
    )

}

export default InputComponent