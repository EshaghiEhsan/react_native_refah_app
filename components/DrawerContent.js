import React from "react";
import {
    Text,
    View,
    SafeAreaView,
    Image,
    TouchableOpacity,
    StyleSheet,
} from 'react-native';
import{COLORS,SIZES,FONTS,icons,images, dummyData} from '../constants'

const DrawerContent = ({navigation}) => {

    return (
        <View style={{flex: 1,backgroundColor:COLORS.transparentBlack,paddingHorizontal:3}}>

            {/* /////// Headdr drawer  */}
            <View style={{height:"20%"}}>

              <View style={{
                marginTop:20,
                paddingHorizontal:20,
                flexDirection:'row',
                alignItems:'center'
              }}>
            
                <Image source={images.icon}
                    style={{width:50,height:50,resizeMode:'contain'}}
                />
                <Text style={{color:COLORS.black,marginTop:4,paddingHorizontal:5,...FONTS.body4}}>
                  رفاه وام بانک رفاه
                </Text>
              </View>
              <View style={{backgroundColor:COLORS.black,marginTop:20,
                  borderBottomColor: 'black',height:0.4}}/>

            </View>

            

            {/* ///// body drawer */}
            <View style={{height:'72%',paddingHorizontal:15,marginTop:5}}>

              <TouchableOpacity style={{height:40,justifyContent:'center',opacity:0.9 }}
               onPress={()=>navigation.navigate('HomeScreen')} >
                <Text style={{color:COLORS.black,...FONTS.h3}}>سیاست‌های اعتباری</Text>
              </TouchableOpacity>

              <TouchableOpacity style={{height:40,marginTop:20,justifyContent:'center',opacity:0.9 }}
               onPress={()=>navigation.navigate('Harkat')} >
                <Text style={{color:COLORS.black,...FONTS.h3}}>طرح حرکت</Text>
              </TouchableOpacity>

              <TouchableOpacity style={{height:40,marginTop:20,justifyContent:'center'}}
               onPress={()=>navigation.navigate('Rabi')} >
                <Text style={{color:COLORS.black,...FONTS.h3}}>طرح ربیع</Text>
              </TouchableOpacity>

              <TouchableOpacity style={{height:40,marginTop:20,justifyContent:'center'}}
               onPress={()=>navigation.navigate('Ofogh')} >
                <Text style={{color:COLORS.black,...FONTS.h3}}>طرح افق</Text>
              </TouchableOpacity>

              <TouchableOpacity style={{height:40,marginTop:20,justifyContent:'center'}}
               onPress={()=>navigation.navigate('Pharma')} >
                <Text style={{color:COLORS.black,...FONTS.h3}}>طرح فارما</Text>
              </TouchableOpacity>

              <TouchableOpacity style={{height:40,marginTop:20,justifyContent:'center'}}
               onPress={()=>navigation.navigate('MehrSalamat')} >
                <Text style={{color:COLORS.black,...FONTS.h3}}>جهش مهر سلامت</Text>
              </TouchableOpacity>
             
            </View>

            {/* ////// bottom drawer  */}
            <View style={{height:'9%',paddingHorizontal:5}}>
              <View style={{backgroundColor:COLORS.black,
                borderBottomColor: 'black',height:1}}/>
                <Text style={{color:COLORS.black,...FONTS.body5}}>طراحی شده توسط احسان اسحاقی</Text>
                <Text style={{color:COLORS.black,...FONTS.body5}}>کد پرسنلی 16617</Text>
            </View>
           
          
        </View>
  );
};


const styles = StyleSheet.create({
    sideMenuProfileIcon: {
      resizeMode: 'center',
      width: 100,
      height: 100,
      borderRadius: 100 / 2,
      alignSelf: 'center',
    },
    iconStyle: {
      width: 15,
      height: 15,
      marginHorizontal: 5,
    },
    customItem: {
      padding: 16,
      flexDirection: 'row',
      alignItems: 'center',
    },
    bottomDrawerContainer:{
        marginBottom:63,
        borderTopColor:COLORS.gray,
        borderTopWidth:0.5,
        flexDirection: 'row',
        alignItems:"center",
        height:'6%'
    }
  });

export default DrawerContent;