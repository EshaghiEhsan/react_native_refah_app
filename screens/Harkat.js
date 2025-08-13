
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
    {id:3,name:"سه ماه"},
    {id:6,name:"شش ماه"},
    {id:9,name:"نه ماه"},
]

const Harkat=({navigation})=>{


    const [average,setAverage]=useState("")
    const [selectedItemDropdown,SetSelectedItemDropdown]=useState(0)
    const [data,setData]=useState(dummyData.harkatData[0])

    const onSelect=(item)=>{
        SetSelectedItemDropdown(item)
    }


    const [result,setResult]=useState()


    useEffect(()=>{
        let result= average.replace(/ /g, '')
        setResult(result)
    },[average])

    
    useEffect(()=>{
        
        if(selectedItemDropdown.id===3){
            setData(dummyData.harkatData[0])
        }else if(selectedItemDropdown.id===6){
            setData(dummyData.harkatData[1])
        }else if(selectedItemDropdown.id===9){
            setData(dummyData.harkatData[2])
        }
    },[selectedItemDropdown])

   
    const [currentIndex, setCurrentIndex] = React.useState(null);
    const ref = React.useRef();

    const handleText=(text)=>{
        // const nameRegex = new RegExp(/^[a-z ,.'-]+(\s)([a-z ,.'-])+$/i);
        setAverage(text.replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1 ').trim())
    }



// console.log(data)
   

    return(

        <View style={{
            flex:1,
            // backgroundColor:COLORS.black
        }}>
            <Header text={'طرح حرکت'} navigation={navigation}/>
            <ImageBackground source={images.backgroundLogo} resizeMode='cover' imageStyle={{opacity:0.04}} style={{flex:1}}>

            <View style={{
                flex:1,
                paddingVertical:SIZES.padding,
                paddingHorizontal:10
                // alignItems:'center',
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
{/* {console.log(data)} */}
                        {selectedItemDropdown!=0&& data.subTime.map(({ id,time,subData }, index) => {
                            return (
                            <View
                                key={time}
                            
                                style={{
                                //    backgroundColor:COLORS.error,
                                    // alignItems:'center',
                                    marginTop:30
                                }}
                            >
                                <TouchableOpacity
                                onPress={() => {
                                    
                                    setCurrentIndex(index === currentIndex ? null : index);
                                }}
                                style={{
                                    flexDirection:'row',
                                    alignItems:'center'
                                    //  backgroundColor:COLORS.dark
                                }}>
                                
                                    <Image source={index===currentIndex?icons.minus:icons.plus}
                                        style={{width:27,height:27,tintColor:COLORS.dark}}
                                    />
                                    <Text style={{
                                            ...FONTS.body3,
                                            marginLeft:5,
                                            color:COLORS.dark
                                        }}>
                                            {time}
                                    </Text>

                                </TouchableOpacity>

                                {/* ///sub Names */}

                                {index === currentIndex && (
                                    <View style={{ marginTop: 10,}}>
                                    {subData.map((subName,index1) => (
                                        <View
                                        key={index1}
                                        style={{
                                            width:'100%',
                                        }}>

                                            <View style={{
                                                 flexDirection:'row',
                                                 alignItems:'center',
                                                 justifyContent:'space-between'
                                            }}>



                                                <Text key={subName.id} style={{  ...FONTS.h4,marginLeft:15,color:COLORS.dark,
                                                    lineHeight: 20 * 1.5,width:"20%" }}>
                                                {subName.percent}
                                                </Text>

                                                

                                                <View style={{
                                                    width:"75%",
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
                                                            ...FONTS.body3,
                                                            letterSpacing:1,
                                                            color:COLORS.dark
                                                        }}>{
                                                            
                                                            (() => {

                                                                /////// مشارکتی

                                                                return( (result*subName.z1).toFixed(0).toString().replace(/\s?/g, '')
                                                                .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())

                                                                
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

                                                      const a= (result*subName.z1)*(subName.id/1200)
                                                      const b=(1-Math.pow(1+(subName.id/1200),-subName.bazpardakht))

                                                      return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                     
                                                    
                                                    return null;
                                                })()
                                            }
                                            </Text>



                                        </View>
                                    ))}
                                    </View>
                                )}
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

export default Harkat
