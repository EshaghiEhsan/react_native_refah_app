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
    {id:2,name:"دو ماه"},
    {id:3,name:"سه ماه"},
    {id:4,name:"چهار ماه"},
    {id:5,name:"پنج ماه"},
]

const Pharma=({navigation})=>{




    const [average,setAverage]=useState("")
    const [etebarSanji,SetEtebarSanji]=useState("")
    const [selectedItemDropdown,SetSelectedItemDropdown]=useState(0)
    const [data,setData]=useState(dummyData.pharmaData[0])

    // console.log(data)

    const onSelect=(item)=>{
        SetSelectedItemDropdown(item)
    }


    const [result,setResult]=useState()


    useEffect(()=>{
        let result= average.replace(/ /g, '')
        setResult(result)
    },[average])

    
    useEffect(()=>{
        
        if(selectedItemDropdown.id===2){
            setData(dummyData.pharmaData[0])
        }else if(selectedItemDropdown.id===3){
            setData(dummyData.pharmaData[1])
        }else if(selectedItemDropdown.id===4){
            setData(dummyData.pharmaData[2])
        }else if(selectedItemDropdown.id===5){
            setData(dummyData.pharmaData[3])
        }
    },[selectedItemDropdown])

   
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
            <Header text={'طرح فارما'} navigation={navigation}/>
            <ImageBackground source={images.backgroundLogo} resizeMode='cover' imageStyle={{opacity:0.04}} style={{flex:1}}>

            <View style={{
                  flex:1,
                  opacity:1,
                  paddingHorizontal:SIZES.radius,
                  paddingVertical:SIZES.padding,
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
                           میانگین حساب جاری
                        </Text>
                    
                        <InputComponent
                            containerStyle={{
                                borderRadius:SIZES.radius,
                                width:SIZES.width/1.7,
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

                        {selectedItemDropdown!=0&& data.subData.map((subName,index) => {
                            return (
                            <View
                                key={index}
                                style={{
                                    marginTop:5
                                }}
                            >

                                {/* ///sub Names */}

                               
                                    <View style={{ marginTop: 10,}}>
                                                
                                        <View style={{
                                            // flexDirection:'row',
                                            alignItems:'center',
                                        }}>

                                            <Text key={subName.id} style={{ ...FONTS.h4,color:COLORS.dark,
                                                lineHeight: 20 * 1.5,fontWeight:"700"
                                                }}>
                                            {subName.part}
                                            </Text>

                                            {/* //////////// zarayeb */}
                                            <View style={{
                                                  width:"98%",
                                                //   backgroundColor:COLORS.black
                                            }}>

                                                {/* //////////////// zarayeb PUBLIC */}


                                                <View style={{
                                                    flexDirection:'row',
                                                    alignItems:'center',
                                                }}>
                                                    <Text style={{ ...FONTS.h4,color:COLORS.dark,
                                                        lineHeight: 20 * 1.5,width:"15%"
                                                        }}>
                                                    عمومی   
                                                    </Text>

                                                    
                                                    <View style={{
                                                        width:"83%",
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
                                                        
                                                        <Text key={index}  style={{
                                                                ...FONTS.h3,
                                                                letterSpacing:1,
                                                                color:COLORS.dark
                                                            }}>{
                                                                
                                                                (() => {

                                                                    if (selectedItemDropdown!=null){
                                                                        return( (result*100*subName.zPublic/100).toFixed(0).toString().replace(/\s?/g, '')
                                                                        .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                    }
                                                                    return null;
                                                                })()


                                                                }
                                                        </Text>
                                                    </View>

                                                </View>


                                                {/* //////////////// zarayeb VIP */}


                                                <View style={{
                                                    flexDirection:'row',
                                                     alignItems:'center',
                                                }}>

                                                    <Text style={{ ...FONTS.h4,color:COLORS.dark,
                                                        lineHeight: 20 * 1.5,width:"15%",
                                                        }}>
                                                    ویژه   
                                                    </Text>

                                                    <View style={{
                                                        width:"83%",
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
                                                        
                                                        <Text key={index}  style={{
                                                                ...FONTS.h3,
                                                                letterSpacing:1,
                                                                color:COLORS.dark
                                                            }}>{
                                                                
                                                                (() => {

                                                                    if (selectedItemDropdown!=null){
                                                                        return( (result*100*subName.zVip/100).toFixed(0).toString().replace(/\s?/g, '')
                                                                        .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                    }
                                                                    return null;
                                                                })()


                                                                }
                                                                </Text>
                                                        {/* ))} */}
                                                    </View>

                                                </View>

                                            </View>
                                          
                                        </View>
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

export default Pharma
