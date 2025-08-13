import React from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    Image,
    Dimensions,
    I18nManager
} from 'react-native';
import{COLORS,SIZES,FONTS,icons,images, dummyData} from '../constants'

const Header=({text,navigation})=>{
    const { width, height } = Dimensions.get('window')

    return(
        
        <View style={{
            flexDirection: 'row',
            alignItems:"center",
            justifyContent:'center',
            width:'100%',
            height:height/14,
            paddingHorizontal:SIZES.base,
            shadowOffset: { width: 10, height: 5 },
            shadowRadius: 1,
            shadowOpacity: 0.5,
            shadowColor:COLORS.dark,
            backgroundColor:COLORS.grey,
            borderBottomEndRadius:10,
            borderBottomStartRadius:10
        }}>
         
            <TouchableOpacity style={{
                alignItems:"center",
                justifyContent:"center",
                width:50,
                height:50,
                position:'absolute',
                right:0,
            }}>
                <Image source={images.icon}
                    style={{width:33,height:33,resizeMode:'contain'}}
                />
            </TouchableOpacity>
            

          
                <Text style={{
                    color:COLORS.dark,
                    position:'absolute',
                    width:'100%',
                    textAlign:'center',
                    fontWeight:'bold'
                }}>{text}</Text>

            <TouchableOpacity style={{
                alignItems:"center",
                justifyContent:"center",
                width:50,
                height:50,
                position:'absolute',
                left:0
            }}
            onPress={()=>navigation.openDrawer()}>
                <Image source={icons.menu}
                    style={{width:23,height:23,tintColor:COLORS.white}}
                />
            </TouchableOpacity>
            

        </View>
    )
}

export default Header;