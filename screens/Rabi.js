/* eslint-disable prettier/prettier */
/* eslint-disable semi */

import React,{useState,useEffect} from 'react';
import {
  Text,
  View,
  TouchableOpacity,
  Image,
  ScrollView,
  I18nManager,
  ImageBackground
} from 'react-native';

import {InputComponent,Dropdown,Header} from '../components'
import {SIZES,FONTS,COLORS,icons, dummyData, images} from '../constants'


import Animated, {
   Layout,
  } from 'react-native-reanimated';

  let averageTime=[
    {id:4,name:"چهار ماه"},
    {id:6,name:"شش ماه"},
    {id:8,name:"هشت ماه"},
    {id:9,name:"نه ماه"},
]

const Rabi=({navigation})=>{


    const [average,setAverage]=useState("")
    const [etebarSanji,SetEtebarSanji]=useState("")
    const [selectedItemDropdown,SetSelectedItemDropdown]=useState(null)

    const onSelect=(item)=>{
        SetSelectedItemDropdown(item)
    }


    const [result,setResult]=useState()


    useEffect(()=>{
        let result= average.replace(/ /g, '')
        setResult(result)
    },[average])

   
    const [currentIndex, setCurrentIndex] = React.useState(null);
    const ref = React.useRef();

    const handleText=(text)=>{
        // const nameRegex = new RegExp(/^[a-z ,.'-]+(\s)([a-z ,.'-])+$/i);
        setAverage(text.replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1 ').trim())
    }




   

    return(

        <View style={{
            flex:1,
            // backgroundColor:COLORS.black
        }}>
            <Header text={'طرح ربیع'} navigation={navigation}/>
            <ImageBackground source={images.backgroundLogo} resizeMode='cover' imageStyle={{opacity:0.04}} style={{flex:1}}>

            <View style={{
                flex:1,
                alignItems:'center',
                paddingVertical:SIZES.padding,
                // backgroundColor:COLORS.black,
                // width:SIZES.width
                // justifyContent:'center'
            }}>
           
                <View style={{
                    // flexDirection:'row',
                    // alignItems:'center',
                    // marginLeft:10,
                    paddingHorizontal:5,
                    // backgroundColor:COLORS.dark,
                    width:"95%",
                    // marginRight:50
                    
                }}>
                    <View style={{flexDirection:'row',alignItems:'center'}}>
                        <Text style={{
                            paddingHorizontal:5,
                            ...FONTS.body3,
                            color:COLORS.dark
                        }}
                        >
                            میانگین حساب 
                        </Text>
                    
                        <InputComponent
                            containerStyle={{
                                borderRadius:SIZES.radius,
                                width:'70%'
                            }}
                            onChange={(text) => handleText(text)}
                            maxLength={25}
                            value={average}
                            keyboardType='numeric'

                        />
                    </View>



                    <View style={{
                        marginTop:10,
                    }}>
                        <Dropdown
                            value={selectedItemDropdown}
                            data={averageTime}
                            onSelect={onSelect}
                        />
                    </View>


                </View>


                <ScrollView style={{
                    flex:1,
                    // backgroundColor:COLORS.error
                }}
                contentContainerStyle={{
                    paddingVertical:SIZES.radius
                }}>

                    <Animated.View
                        ref={ref}
                        layout={Layout.easing()}
                        style={{
                            flex: 1,
                            justifyContent: 'center',
                        }}
                    >

                        {dummyData.RabiZarib.map(({ id,subName }, index) => {
                            return (
                            <View
                                key={id}
                                style={{
                                    marginTop:30
                                }}
                            >

                                {/* ///sub Names */}

                               
                                    <View style={{ marginTop: 10,}}>
                                    {subName.map((subName,index1) => (
                                        <View
                                            key={index1}
                                            style={{
                                                width:'100%',
                                                marginTop:2
                                            }}>
                                                
                                                <View style={{
                                                    flexDirection:'row',
                                                    alignItems:'center',
                                                    // justifyContent:'space-between'
                                                }}>

                                                    <Text key={subName.id} style={{ ...FONTS.h4,marginLeft:15,color:COLORS.dark,
                                                        lineHeight: 20 * 1.5,width:"20%"
                                                        }}>
                                                    {subName.title}
                                                    </Text>

                                                    

                                                    <View style={{
                                                        width:"73%",
                                                        height:40,
                                                        borderColor:COLORS.dark,
                                                        // backgroundColor:COLORS.error,
                                                        borderWidth:0.8,
                                                        borderTopColor:COLORS.light,
                                                        borderEndColor:COLORS.lavender,
                                                        borderStartColor:COLORS.periwinkle,
                                                        borderBottomColor:COLORS.periwinkle,
                                                        // alignItems:'center',
                                                        paddingHorizontal:10,
                                                        justifyContent:'center',
                                                        marginTop:3,
                                                        // paddingHorizontal:SIZES.base
                                                    }}>
                                                        
                                                        {/* {Mosharekati.map(({id,average},index)=>( */}
                                                        <Text key={index1}  style={{
                                                                ...FONTS.h3,
                                                                letterSpacing:1,
                                                                color:COLORS.dark
                                                            }}>{
                                                                
                                                                (() => {

                                                                    if (selectedItemDropdown!=null){
                                                                        
                                                                        // if month === 4
                                                                        if(selectedItemDropdown.id==4){
                                                                            return( (result*subName.z1).toFixed(0).toString().replace(/\s?/g, '')
                                                                            .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                        

                                                                        }

                                                                        // if month === 6
                                                                        else if(selectedItemDropdown.id==6){
                                                                            return( (result*subName.z2).toFixed(0).toString().replace(/\s?/g, '')
                                                                            .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim()
            )
                                                                        
                                                                        }

                                                                        // if month === 8
                                                                        else if(selectedItemDropdown.id==8){
                                                                            return((result*subName.z3).toFixed(0).toString().replace(/\s?/g, '')
                                                                            .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                            

                                                                        }

                                                                        // if month === 9
                                                                        else if(selectedItemDropdown.id==9){
                                                                            return((result*subName.z4).toFixed(0).toString().replace(/\s?/g, '')
                                                                            .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                            
                                                                        }


                                                                    }
                                                                    return null;
                                                                })()


                                                                }
                                                                </Text>
                                                        {/* ))} */}
                                                    </View>
                                                </View>

                                                <Text style={{
                                                    ...FONTS.body6,
                                                    color:COLORS.dark,
                                                    marginStart:100,
                                                    marginTop:-4,
                                                    fontWeight:'bold'
                                                }}>
                                                {
                                                    (() => {

                                                        const fix = (a =>
                                                            (a.toString().match(/e/) ? Number(a.toString().match(/[^e]*/)[0]) : a).toFixed(0)
                                                        );

                                                        if (selectedItemDropdown!=null){
                                                            
                                                            // if month === 4
                                                            if(selectedItemDropdown.id==4){
        
                                                                return("مبلغ هر قسط: "+fix(result*subName.z1/subName.id).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                            
                                                            }

                                                            // if month === 6
                                                            else if(selectedItemDropdown.id==6){
        
                                                                return("مبلغ هر قسط: "+fix(result*subName.z2/subName.id).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                            
                                                            
                                                            }

                                                            // if month === 8
                                                            else if(selectedItemDropdown.id==8){
        
                                                                return("مبلغ هر قسط: "+fix(result*subName.z3/subName.id).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                            

                                                            }

                                                            // if month === 9
                                                            else if(selectedItemDropdown.id==9){
        
                                                                return("مبلغ هر قسط: "+fix(result*subName.z4/subName.id).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                            
                                                            }


                                                        }
                                                        return null;
                                                    })()

                                                }
                                                </Text>


                                        </View>
                                    ))}
                                    </View>
                              
                            </View>
                            );
                        })}

                    </Animated.View>

                
            
                </ScrollView>
            
            </View>
            </ImageBackground>
        </View>
    )
}

export default Rabi
