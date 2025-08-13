
import React,{useState,useEffect} from 'react';
import {
  Text,
  View,
  TouchableOpacity,
  Image,
  ScrollView,
  I18nManager,
  ImageBackground,
} from 'react-native';

import {InputComponent,MonthButton,Header,RadioButton} from '../components'
import {SIZES,FONTS,COLORS,icons, dummyData, images} from '../constants'


import Animated, {
   Layout,
  } from 'react-native-reanimated';



const Ofogh=({navigation})=>{

    /// radio button
    const [option, setOption] = useState(1);
    const dataRadio = [
        {id:1, value: 'بدون کاهش نرخ سود' },
        {id:2, value: 'کاهش نرخ سود با افزایش مدت سپرده گذاری' },
        {id:3, value: 'کاهش نرخ سود با کاهش مدت بازپرداخت' },
      ];

      const [selectedPercent, setSelectedPercent] = useState(1);
      const percentDataRadio=[
        {id:1, value: '0 درصد' },
        {id:2, value: '1 درصد' },
        {id:3, value: '2 درصد' },
        {id:4, value: '3 درصد' },
      ]

    const [average,setAverage]=useState("")

    const [enable,setEnable]=useState(0)


    const [result,setResult]=useState()


    useEffect(()=>{
        let result= average.replace(/ /g, '')
        setResult(result)
    },[average])

   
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
            <Header text={" طرح افق "} navigation={navigation}/>
            <ImageBackground source={images.backgroundLogo} resizeMode='cover' imageStyle={{opacity:0.05}} style={{flex:1}}>

            <View style={{
                flex:1,
                opacity:1,
                paddingHorizontal:SIZES.radius,
                paddingVertical:SIZES.padding,
                // backgroundColor:COLORS.dark
            }}>
           
           <View style={{
                    // flexDirection:'row',
                    // alignItems:'center',
                    // marginLeft:10,
                    paddingHorizontal:5,
                    // backgroundColor:COLORS.error,
                    width:"100%",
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

                    {/* ///////// radio buttun */}

                    <View style={{marginTop:10}}>

                        <RadioButton 
                            data={dataRadio}
                            radioStyle={{}} 
                            onSelect={(id) => setOption(id)} 
                        />

                        {
                            (() => {
                                // if(option===3){
                                //     if(selectedPercent===1){
                                //        setBazpardakhtData(dummyData.OfoghZarib0Percent)
                                        
                                //     }else if(selectedPercent===2){
                                //         setBazpardakhtData(dummyData.OfoghZarib1Percent)
                                        
                                //     }else if(selectedPercent===3){
                                //         setBazpardakhtData(dummyData.OfoghZarib2Percent)
                                //     }else if(selectedPercent===4){
                                //         setBazpardakhtData(dummyData.OfoghZarib3Percent)
                                //     }
                                // }
                                if(option===2 || option ===3) {
                                        return (

                                           <View style={{marginTop:10}}>
                                                <RadioButton 
                                                    data={percentDataRadio}
                                                    onSelect={(id) => setSelectedPercent(id)}
                                                    radioStyle={{flexDirection:'row'}} 
                                                />
                                           </View>
                                        )
                                    }
                                  
                                    else {
                                        return null
                                    }
                                
                            })()  
                        }
                        
                    </View>


                    <View style={{marginTop:10}}>
                        <Text style={{
                            paddingHorizontal:5,
                            ...FONTS.body3,
                            color:COLORS.dark
                        }}
                        >
                            مدت میانگین:
                        </Text>
                    </View>

                    <View style={{
                        flexDirection:'row',
                        flexWrap:'wrap',
                        width:SIZES.width/1.2,
                        // paddingHorizontal:10
                        // backgroundColor:COLORS.dark,
                        // justifyContent:'space-between'
                    }}>

                        {
                            (() => {
                                if(option===2) {
                                        if(selectedPercent===4){
                                            return(dummyData.OfoghMounth3Percent.map((mounth,index)=>{
                                                return(
                                                    <MonthButton key={mounth.id} id={mounth.id} 
                                                    title={mounth.title} enable={enable} setEnable={setEnable}/>
                                                )
                                                
                                            }))
                                        }else if(selectedPercent===3){
                                            return(dummyData.OfoghMounth2Percent.map((mounth,index)=>{
                                                return(
                                                    <MonthButton key={mounth.id} id={mounth.id} 
                                                    title={mounth.title} enable={enable} setEnable={setEnable}/>
                                                )
                                                
                                            }))
                                        }else if(selectedPercent===2){
                                            return(dummyData.OfoghMounth1Percent.map((mounth,index)=>{
                                                return(
                                                    <MonthButton key={mounth.id} id={mounth.id} 
                                                    title={mounth.title} enable={enable} setEnable={setEnable}/>
                                                )
                                                
                                            }))
                                        }else if(selectedPercent===1){
                                            return(dummyData.OfoghMounth0Percent.map((mounth,index)=>{
                                                return(
                                                    <MonthButton key={mounth.id} id={mounth.id} 
                                                    title={mounth.title} enable={enable} setEnable={setEnable}/>
                                                )
                                                
                                            }))
                                        }
                                     
                                    } else {
                                        return(
                                            dummyData.OfoghMounth.map((mounth,index)=>{
                                                return(
                                                    <MonthButton key={mounth.id} id={mounth.id} 
                                                    title={mounth.title} enable={enable} setEnable={setEnable}/>
                                                )
                                            
                                            })
                                        )
                                        
                                    }
                            })()  
                        }

                    </View>

                    <Text style={{
                            paddingHorizontal:5,
                            ...FONTS.body3,
                            color:COLORS.dark,
                            marginTop:15,
                        }}
                        >
                           مدت بازپرداخت:
                        </Text>



                </View>

                <ScrollView style={{
                    flex:1,
                    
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

                        {
                            (() => {
                                if(option===3) {
                                        if(selectedPercent===4){
                                            return(
                                           
                                                dummyData.OfoghZarib3Percent.map((subData, index) => {
                                                    return (
                                                    <View
                                                        key={index}
                                                        style={{
                                                            marginTop:5
                                                        }}
                                                    >
    
                                                        {/* ///sub Names */}
    
                                                    
                                                            <View>
                                                                <View
                                                                    key={index}
                                                                    style={{
                                                                        width:'100%',
                                                                        // marginTop:2
                                                                    }}>
                                                                        
                                                                        <View style={{
                                                                            flexDirection:'row',
                                                                            alignItems:'center',
                                                                            // justifyContent:'space-between'
                                                                        }}>
    
                                                                            <Text key={subData.id} style={{ ...FONTS.h4,marginLeft:15,color:COLORS.dark,
                                                                                lineHeight: 20 * 1.5,width:"20%"
                                                                                }}>
                                                                            {subData.title}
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
                                                                                // paddingHorizontal:SIZES.base
                                                                            }}>
                                                                                
                                                                                {/* {Mosharekati.map(({id,average},index)=>( */}
                                                                                <Text key={index}  style={{
                                                                                        ...FONTS.h3,
                                                                                        letterSpacing:1,
                                                                                        color:COLORS.dark
                                                                                    }}>{
                                                                                        
                                                                                        (() => {
    
                                                                                            if (enable!==0){
                                                                                                
                                                                                                // if month === 4
                                                                                                if(enable==1){
                                                                                                    return( (result*subData.z1).toFixed(0).toString().replace(/\s?/g, '')
                                                                                                    .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                                            
                                                                                                }
    
                                                                                                // if month === 6
                                                                                                else if(enable==2){
                                                                                                    return( (result*subData.z2).toFixed(0).toString().replace(/\s?/g, '')
                                                                                                    .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim()
                                    )
                                                                                                }
    
                                                                                                // if month === 8
                                                                                                else if(enable==3){
                                                                                                    return((result*subData.z3).toFixed(0).toString().replace(/\s?/g, '')
                                                                                                    .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                                                    
                                                                                                }
    
                                                                                                // if month === 9
                                                                                                else if(enable==4){
                                                                                                    return((result*subData.z4).toFixed(0).toString().replace(/\s?/g, '')
                                                                                                    .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                                                    
                                                                                                }
                                                                                                else if(enable==5){
                                                                                                    return((result*subData.z5).toFixed(0).toString().replace(/\s?/g, '')
                                                                                                    .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                                                    
                                                                                                }
                                                                                                else if(enable==6){
                                                                                                    return((result*subData.z6).toFixed(0).toString().replace(/\s?/g, '')
                                                                                                    .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                                                    
                                                                                                }
                                                                                                else if(enable==7){
                                                                                                    return((result*subData.z7).toFixed(0).toString().replace(/\s?/g, '')
                                                                                                    .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                                                    
                                                                                                }
                                                                                                else if(enable==8){
                                                                                                    return((result*subData.z8).toFixed(0).toString().replace(/\s?/g, '')
                                                                                                    .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                                                    
                                                                                                }
                                                                                                else if(enable==9){
                                                                                                    return((result*subData.z9).toFixed(0).toString().replace(/\s?/g, '')
                                                                                                    .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                                                    
                                                                                                }
                                                                                                else if(enable==10){
                                                                                                    return((result*subData.z10).toFixed(0).toString().replace(/\s?/g, '')
                                                                                                    .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                                                    
                                                                                                }
                                                                                                else if(enable==11){
                                                                                                    return((result*subData.z11).toFixed(0).toString().replace(/\s?/g, '')
                                                                                                    .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                                                    
                                                                                                }
                                                                                                else if(enable==12){
                                                                                                    return((result*subData.z12).toFixed(0).toString().replace(/\s?/g, '')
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
    
                                                                                if (enable!=null){
                                                                                    
                                                                                    // if month === 4
                                                                                    if(enable==1){
    
                                                                                        const a= (result*subData.z1)*(4/1200)
                                                                                        const b=(1-Math.pow(1+(4/1200),-subData.id))
                                
                                                                                        return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                    
                                                                                    }
    
                                                                                    // if month === 6
                                                                                    else if(enable==2){
                                
                                                                                        const a= (result*subData.z2)*(4/1200)
                                                                                        const b=(1-Math.pow(1+(4/1200),-subData.id))
                                
                                                                                        return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                    
                                                                                    }
    
                                                                                    // if month === 8
                                                                                    else if(enable==3){
                                
                                                                                        const a= (result*subData.z3)*(4/1200)
                                                                                        const b=(1-Math.pow(1+(4/1200),-subData.id))
                                
                                                                                        return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                    
                                                                                    }
    
                                                                                    // if month === 9
                                                                                    else if(enable==4){
                                
                                                                                        const a= (result*subData.z4)*(4/1200)
                                                                                        const b=(1-Math.pow(1+(4/1200),-subData.id))
                                
                                                                                        return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                    
                                                                                    }
    
                                                                                    else if(enable==5){
                                
                                                                                        const a= (result*subData.z5)*(4/1200)
                                                                                        const b=(1-Math.pow(1+(4/1200),-subData.id))
                                
                                                                                        return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                    
                                                                                    }
                                                                                    else if(enable==6){
                                
                                                                                        const a= (result*subData.z6)*(4/1200)
                                                                                        const b=(1-Math.pow(1+(4/1200),-subData.id))
                                
                                                                                        return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                    
                                                                                    }
                                                                                    else if(enable==7){
                                
                                                                                        const a= (result*subData.z7)*(4/1200)
                                                                                        const b=(1-Math.pow(1+(4/1200),-subData.id))
                                
                                                                                        return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                    
                                                                                    }
                                                                                    else if(enable==8){
                                
                                                                                        const a= (result*subData.z8)*(4/1200)
                                                                                        const b=(1-Math.pow(1+(4/1200),-subData.id))
                                
                                                                                        return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                    
                                                                                    }
                                                                                    else if(enable==9){
                                
                                                                                        const a= (result*subData.z9)*(4/1200)
                                                                                        const b=(1-Math.pow(1+(4/1200),-subData.id))
                                
                                                                                        return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                    
                                                                                    }
                                                                                    else if(enable==10){
                                
                                                                                        const a= (result*subData.z10)*(4/1200)
                                                                                        const b=(1-Math.pow(1+(4/1200),-subData.id))
                                
                                                                                        return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                    
                                                                                    }
                                                                                    else if(enable==11){
                                
                                                                                        const a= (result*subData.z11)*(4/1200)
                                                                                        const b=(1-Math.pow(1+(4/1200),-subData.id))
                                
                                                                                        return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                    
                                                                                    }
                                                                                    else if(enable==12){
                                
                                                                                        const a= (result*subData.z12)*(4/1200)
                                                                                        const b=(1-Math.pow(1+(4/1200),-subData.id))
                                
                                                                                        return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                    
                                                                                    }
    
                                                                                }
                                                                                return null;
                                                                            })()
    
                                                                        }
                                                                        </Text>
    
    
                                                                </View>
                                                        
                                                            </View>
                                                    
                                                    </View>
                                                    );
                                                })
                                            )
                                        }else if(selectedPercent===3){
                                            return(
                                           
                                                dummyData.OfoghZarib2Percent.map((subData, index) => {
                                                    return (
                                                    <View
                                                        key={index}
                                                        style={{
                                                            marginTop:5
                                                        }}
                                                    >
    
                                                        {/* ///sub Names */}
    
                                                    
                                                            <View>
                                                                <View
                                                                    key={index}
                                                                    style={{
                                                                        width:'100%',
                                                                        // marginTop:2
                                                                    }}>
                                                                        
                                                                        <View style={{
                                                                            flexDirection:'row',
                                                                            alignItems:'center',
                                                                            // justifyContent:'space-between'
                                                                        }}>
    
                                                                            <Text key={subData.id} style={{ ...FONTS.h4,marginLeft:15,color:COLORS.dark,
                                                                                lineHeight: 20 * 1.5,width:"20%"
                                                                                }}>
                                                                            {subData.title}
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
                                                                                // paddingHorizontal:SIZES.base
                                                                            }}>
                                                                                
                                                                                {/* {Mosharekati.map(({id,average},index)=>( */}
                                                                                <Text key={index}  style={{
                                                                                        ...FONTS.h3,
                                                                                        letterSpacing:1,
                                                                                        color:COLORS.dark
                                                                                    }}>{
                                                                                        
                                                                                        (() => {
    
                                                                                            if (enable!==0){
                                                                                                
                                                                                                // if month === 4
                                                                                                if(enable==1){
                                                                                                    return( (result*subData.z1).toFixed(0).toString().replace(/\s?/g, '')
                                                                                                    .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                                            
                                                                                                }
    
                                                                                                // if month === 6
                                                                                                else if(enable==2){
                                                                                                    return( (result*subData.z2).toFixed(0).toString().replace(/\s?/g, '')
                                                                                                    .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim()
                                    )
                                                                                                }
    
                                                                                                // if month === 8
                                                                                                else if(enable==3){
                                                                                                    return((result*subData.z3).toFixed(0).toString().replace(/\s?/g, '')
                                                                                                    .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                                                    
                                                                                                }
    
                                                                                                // if month === 9
                                                                                                else if(enable==4){
                                                                                                    return((result*subData.z4).toFixed(0).toString().replace(/\s?/g, '')
                                                                                                    .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                                                    
                                                                                                }
                                                                                                else if(enable==5){
                                                                                                    return((result*subData.z5).toFixed(0).toString().replace(/\s?/g, '')
                                                                                                    .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                                                    
                                                                                                }
                                                                                                else if(enable==6){
                                                                                                    return((result*subData.z6).toFixed(0).toString().replace(/\s?/g, '')
                                                                                                    .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                                                    
                                                                                                }
                                                                                                else if(enable==7){
                                                                                                    return((result*subData.z7).toFixed(0).toString().replace(/\s?/g, '')
                                                                                                    .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                                                    
                                                                                                }
                                                                                                else if(enable==8){
                                                                                                    return((result*subData.z8).toFixed(0).toString().replace(/\s?/g, '')
                                                                                                    .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                                                    
                                                                                                }
                                                                                                else if(enable==9){
                                                                                                    return((result*subData.z9).toFixed(0).toString().replace(/\s?/g, '')
                                                                                                    .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                                                    
                                                                                                }
                                                                                                else if(enable==10){
                                                                                                    return((result*subData.z10).toFixed(0).toString().replace(/\s?/g, '')
                                                                                                    .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                                                    
                                                                                                }
                                                                                                else if(enable==11){
                                                                                                    return((result*subData.z11).toFixed(0).toString().replace(/\s?/g, '')
                                                                                                    .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                                                    
                                                                                                }
                                                                                                else if(enable==12){
                                                                                                    return((result*subData.z12).toFixed(0).toString().replace(/\s?/g, '')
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
    
                                                                                if (enable!=null){
                                                                                    
                                                                                    // if month === 4
                                                                                    if(enable==1){
    
                                                                                        const a= (result*subData.z1)*(4/1200)
                                                                                        const b=(1-Math.pow(1+(4/1200),-subData.id))
                                
                                                                                        return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                    
                                                                                    }
    
                                                                                    // if month === 6
                                                                                    else if(enable==2){
                                
                                                                                        const a= (result*subData.z2)*(4/1200)
                                                                                        const b=(1-Math.pow(1+(4/1200),-subData.id))
                                
                                                                                        return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                    
                                                                                    }
    
                                                                                    // if month === 8
                                                                                    else if(enable==3){
                                
                                                                                        const a= (result*subData.z3)*(4/1200)
                                                                                        const b=(1-Math.pow(1+(4/1200),-subData.id))
                                
                                                                                        return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                    
                                                                                    }
    
                                                                                    // if month === 9
                                                                                    else if(enable==4){
                                
                                                                                        const a= (result*subData.z4)*(4/1200)
                                                                                        const b=(1-Math.pow(1+(4/1200),-subData.id))
                                
                                                                                        return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                    
                                                                                    }
    
                                                                                    else if(enable==5){
                                
                                                                                        const a= (result*subData.z5)*(4/1200)
                                                                                        const b=(1-Math.pow(1+(4/1200),-subData.id))
                                
                                                                                        return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                    
                                                                                    }
                                                                                    else if(enable==6){
                                
                                                                                        const a= (result*subData.z6)*(4/1200)
                                                                                        const b=(1-Math.pow(1+(4/1200),-subData.id))
                                
                                                                                        return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                    
                                                                                    }
                                                                                    else if(enable==7){
                                
                                                                                        const a= (result*subData.z7)*(4/1200)
                                                                                        const b=(1-Math.pow(1+(4/1200),-subData.id))
                                
                                                                                        return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                    
                                                                                    }
                                                                                    else if(enable==8){
                                
                                                                                        const a= (result*subData.z8)*(4/1200)
                                                                                        const b=(1-Math.pow(1+(4/1200),-subData.id))
                                
                                                                                        return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                    
                                                                                    }
                                                                                    else if(enable==9){
                                
                                                                                        const a= (result*subData.z9)*(4/1200)
                                                                                        const b=(1-Math.pow(1+(4/1200),-subData.id))
                                
                                                                                        return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                    
                                                                                    }
                                                                                    else if(enable==10){
                                
                                                                                        const a= (result*subData.z10)*(4/1200)
                                                                                        const b=(1-Math.pow(1+(4/1200),-subData.id))
                                
                                                                                        return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                    
                                                                                    }
                                                                                    else if(enable==11){
                                
                                                                                        const a= (result*subData.z11)*(4/1200)
                                                                                        const b=(1-Math.pow(1+(4/1200),-subData.id))
                                
                                                                                        return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                    
                                                                                    }
                                                                                    else if(enable==12){
                                
                                                                                        const a= (result*subData.z12)*(4/1200)
                                                                                        const b=(1-Math.pow(1+(4/1200),-subData.id))
                                
                                                                                        return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                    
                                                                                    }
    
                                                                                }
                                                                                return null;
                                                                            })()
    
                                                                        }
                                                                        </Text>
    
    
                                                                </View>
                                                        
                                                            </View>
                                                    
                                                    </View>
                                                    );
                                                })
                                            )
                                        }else if(selectedPercent===2){
                                            return(
                                           
                                                dummyData.OfoghZarib1Percent.map((subData, index) => {
                                                    return (
                                                    <View
                                                        key={index}
                                                        style={{
                                                            marginTop:5
                                                        }}
                                                    >
    
                                                        {/* ///sub Names */}
    
                                                    
                                                            <View>
                                                                <View
                                                                    key={index}
                                                                    style={{
                                                                        width:'100%',
                                                                        // marginTop:2
                                                                    }}>
                                                                        
                                                                        <View style={{
                                                                            flexDirection:'row',
                                                                            alignItems:'center',
                                                                            // justifyContent:'space-between'
                                                                        }}>
    
                                                                            <Text key={subData.id} style={{ ...FONTS.h4,marginLeft:15,color:COLORS.dark,
                                                                                lineHeight: 20 * 1.5,width:"20%"
                                                                                }}>
                                                                            {subData.title}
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
                                                                                // paddingHorizontal:SIZES.base
                                                                            }}>
                                                                                
                                                                                {/* {Mosharekati.map(({id,average},index)=>( */}
                                                                                <Text key={index}  style={{
                                                                                        ...FONTS.h3,
                                                                                        letterSpacing:1,
                                                                                        color:COLORS.dark
                                                                                    }}>{
                                                                                        
                                                                                        (() => {
    
                                                                                            if (enable!==0){
                                                                                                
                                                                                                // if month === 4
                                                                                                if(enable==1){
                                                                                                    return( (result*subData.z1).toFixed(0).toString().replace(/\s?/g, '')
                                                                                                    .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                                            
                                                                                                }
    
                                                                                                // if month === 6
                                                                                                else if(enable==2){
                                                                                                    return( (result*subData.z2).toFixed(0).toString().replace(/\s?/g, '')
                                                                                                    .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim()
                                    )
                                                                                                }
    
                                                                                                // if month === 8
                                                                                                else if(enable==3){
                                                                                                    return((result*subData.z3).toFixed(0).toString().replace(/\s?/g, '')
                                                                                                    .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                                                    
                                                                                                }
    
                                                                                                // if month === 9
                                                                                                else if(enable==4){
                                                                                                    return((result*subData.z4).toFixed(0).toString().replace(/\s?/g, '')
                                                                                                    .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                                                    
                                                                                                }
                                                                                                else if(enable==5){
                                                                                                    return((result*subData.z5).toFixed(0).toString().replace(/\s?/g, '')
                                                                                                    .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                                                    
                                                                                                }
                                                                                                else if(enable==6){
                                                                                                    return((result*subData.z6).toFixed(0).toString().replace(/\s?/g, '')
                                                                                                    .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                                                    
                                                                                                }
                                                                                                else if(enable==7){
                                                                                                    return((result*subData.z7).toFixed(0).toString().replace(/\s?/g, '')
                                                                                                    .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                                                    
                                                                                                }
                                                                                                else if(enable==8){
                                                                                                    return((result*subData.z8).toFixed(0).toString().replace(/\s?/g, '')
                                                                                                    .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                                                    
                                                                                                }
                                                                                                else if(enable==9){
                                                                                                    return((result*subData.z9).toFixed(0).toString().replace(/\s?/g, '')
                                                                                                    .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                                                    
                                                                                                }
                                                                                                else if(enable==10){
                                                                                                    return((result*subData.z10).toFixed(0).toString().replace(/\s?/g, '')
                                                                                                    .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                                                    
                                                                                                }
                                                                                                else if(enable==11){
                                                                                                    return((result*subData.z11).toFixed(0).toString().replace(/\s?/g, '')
                                                                                                    .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                                                    
                                                                                                }
                                                                                                else if(enable==12){
                                                                                                    return((result*subData.z12).toFixed(0).toString().replace(/\s?/g, '')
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
    
                                                                                if (enable!=null){
                                                                                    
                                                                                    // if month === 4
                                                                                    if(enable==1){
    
                                                                                        const a= (result*subData.z1)*(4/1200)
                                                                                        const b=(1-Math.pow(1+(4/1200),-subData.id))
                                
                                                                                        return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                    
                                                                                    }
    
                                                                                    // if month === 6
                                                                                    else if(enable==2){
                                
                                                                                        const a= (result*subData.z2)*(4/1200)
                                                                                        const b=(1-Math.pow(1+(4/1200),-subData.id))
                                
                                                                                        return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                    
                                                                                    }
    
                                                                                    // if month === 8
                                                                                    else if(enable==3){
                                
                                                                                        const a= (result*subData.z3)*(4/1200)
                                                                                        const b=(1-Math.pow(1+(4/1200),-subData.id))
                                
                                                                                        return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                    
                                                                                    }
    
                                                                                    // if month === 9
                                                                                    else if(enable==4){
                                
                                                                                        const a= (result*subData.z4)*(4/1200)
                                                                                        const b=(1-Math.pow(1+(4/1200),-subData.id))
                                
                                                                                        return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                    
                                                                                    }
    
                                                                                    else if(enable==5){
                                
                                                                                        const a= (result*subData.z5)*(4/1200)
                                                                                        const b=(1-Math.pow(1+(4/1200),-subData.id))
                                
                                                                                        return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                    
                                                                                    }
                                                                                    else if(enable==6){
                                
                                                                                        const a= (result*subData.z6)*(4/1200)
                                                                                        const b=(1-Math.pow(1+(4/1200),-subData.id))
                                
                                                                                        return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                    
                                                                                    }
                                                                                    else if(enable==7){
                                
                                                                                        const a= (result*subData.z7)*(4/1200)
                                                                                        const b=(1-Math.pow(1+(4/1200),-subData.id))
                                
                                                                                        return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                    
                                                                                    }
                                                                                    else if(enable==8){
                                
                                                                                        const a= (result*subData.z8)*(4/1200)
                                                                                        const b=(1-Math.pow(1+(4/1200),-subData.id))
                                
                                                                                        return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                    
                                                                                    }
                                                                                    else if(enable==9){
                                
                                                                                        const a= (result*subData.z9)*(4/1200)
                                                                                        const b=(1-Math.pow(1+(4/1200),-subData.id))
                                
                                                                                        return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                    
                                                                                    }
                                                                                    else if(enable==10){
                                
                                                                                        const a= (result*subData.z10)*(4/1200)
                                                                                        const b=(1-Math.pow(1+(4/1200),-subData.id))
                                
                                                                                        return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                    
                                                                                    }
                                                                                    else if(enable==11){
                                
                                                                                        const a= (result*subData.z11)*(4/1200)
                                                                                        const b=(1-Math.pow(1+(4/1200),-subData.id))
                                
                                                                                        return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                    
                                                                                    }
                                                                                    else if(enable==12){
                                
                                                                                        const a= (result*subData.z12)*(4/1200)
                                                                                        const b=(1-Math.pow(1+(4/1200),-subData.id))
                                
                                                                                        return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                    
                                                                                    }
    
                                                                                }
                                                                                return null;
                                                                            })()
    
                                                                        }
                                                                        </Text>
    
    
                                                                </View>
                                                        
                                                            </View>
                                                    
                                                    </View>
                                                    );
                                                })
                                            )
                                        }else if(selectedPercent===1){
                                            return(
                                           
                                                dummyData.OfoghZarib0Percent.map((subData, index) => {
                                                    return (
                                                    <View
                                                        key={index}
                                                        style={{
                                                            marginTop:5
                                                        }}
                                                    >
    
                                                        {/* ///sub Names */}
    
                                                    
                                                            <View>
                                                                <View
                                                                    key={index}
                                                                    style={{
                                                                        width:'100%',
                                                                        // marginTop:2
                                                                    }}>
                                                                        
                                                                        <View style={{
                                                                            flexDirection:'row',
                                                                            alignItems:'center',
                                                                            // justifyContent:'space-between'
                                                                        }}>
    
                                                                            <Text key={subData.id} style={{ ...FONTS.h4,marginLeft:15,color:COLORS.dark,
                                                                                lineHeight: 20 * 1.5,width:"20%"
                                                                                }}>
                                                                            {subData.title}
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
                                                                                // paddingHorizontal:SIZES.base
                                                                            }}>
                                                                                
                                                                                {/* {Mosharekati.map(({id,average},index)=>( */}
                                                                                <Text key={index}  style={{
                                                                                        ...FONTS.h3,
                                                                                        letterSpacing:1,
                                                                                        color:COLORS.dark
                                                                                    }}>{
                                                                                        
                                                                                        (() => {
    
                                                                                            if (enable!==0){
                                                                                                
                                                                                                // if month === 4
                                                                                                if(enable==1){
                                                                                                    return( (result*subData.z1).toFixed(0).toString().replace(/\s?/g, '')
                                                                                                    .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                                            
                                                                                                }
    
                                                                                                // if month === 6
                                                                                                else if(enable==2){
                                                                                                    return( (result*subData.z2).toFixed(0).toString().replace(/\s?/g, '')
                                                                                                    .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim()
                                    )
                                                                                                }
    
                                                                                                // if month === 8
                                                                                                else if(enable==3){
                                                                                                    return((result*subData.z3).toFixed(0).toString().replace(/\s?/g, '')
                                                                                                    .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                                                    
                                                                                                }
    
                                                                                                // if month === 9
                                                                                                else if(enable==4){
                                                                                                    return((result*subData.z4).toFixed(0).toString().replace(/\s?/g, '')
                                                                                                    .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                                                    
                                                                                                }
                                                                                                else if(enable==5){
                                                                                                    return((result*subData.z5).toFixed(0).toString().replace(/\s?/g, '')
                                                                                                    .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                                                    
                                                                                                }
                                                                                                else if(enable==6){
                                                                                                    return((result*subData.z6).toFixed(0).toString().replace(/\s?/g, '')
                                                                                                    .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                                                    
                                                                                                }
                                                                                                else if(enable==7){
                                                                                                    return((result*subData.z7).toFixed(0).toString().replace(/\s?/g, '')
                                                                                                    .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                                                    
                                                                                                }
                                                                                                else if(enable==8){
                                                                                                    return((result*subData.z8).toFixed(0).toString().replace(/\s?/g, '')
                                                                                                    .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                                                    
                                                                                                }
                                                                                                else if(enable==9){
                                                                                                    return((result*subData.z9).toFixed(0).toString().replace(/\s?/g, '')
                                                                                                    .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                                                    
                                                                                                }
                                                                                                else if(enable==10){
                                                                                                    return((result*subData.z10).toFixed(0).toString().replace(/\s?/g, '')
                                                                                                    .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                                                    
                                                                                                }
                                                                                                else if(enable==11){
                                                                                                    return((result*subData.z11).toFixed(0).toString().replace(/\s?/g, '')
                                                                                                    .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                                                    
                                                                                                }
                                                                                                else if(enable==12){
                                                                                                    return((result*subData.z12).toFixed(0).toString().replace(/\s?/g, '')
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
    
                                                                                if (enable!=null){
                                                                                    
                                                                                    // if month === 4
                                                                                    if(enable==1){
    
                                                                                        const a= (result*subData.z1)*(4/1200)
                                                                                        const b=(1-Math.pow(1+(4/1200),-subData.id))
                                
                                                                                        return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                    
                                                                                    }
    
                                                                                    // if month === 6
                                                                                    else if(enable==2){
                                
                                                                                        const a= (result*subData.z2)*(4/1200)
                                                                                        const b=(1-Math.pow(1+(4/1200),-subData.id))
                                
                                                                                        return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                    
                                                                                    }
    
                                                                                    // if month === 8
                                                                                    else if(enable==3){
                                
                                                                                        const a= (result*subData.z3)*(4/1200)
                                                                                        const b=(1-Math.pow(1+(4/1200),-subData.id))
                                
                                                                                        return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                    
                                                                                    }
    
                                                                                    // if month === 9
                                                                                    else if(enable==4){
                                
                                                                                        const a= (result*subData.z4)*(4/1200)
                                                                                        const b=(1-Math.pow(1+(4/1200),-subData.id))
                                
                                                                                        return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                    
                                                                                    }
    
                                                                                    else if(enable==5){
                                
                                                                                        const a= (result*subData.z5)*(4/1200)
                                                                                        const b=(1-Math.pow(1+(4/1200),-subData.id))
                                
                                                                                        return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                    
                                                                                    }
                                                                                    else if(enable==6){
                                
                                                                                        const a= (result*subData.z6)*(4/1200)
                                                                                        const b=(1-Math.pow(1+(4/1200),-subData.id))
                                
                                                                                        return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                    
                                                                                    }
                                                                                    else if(enable==7){
                                
                                                                                        const a= (result*subData.z7)*(4/1200)
                                                                                        const b=(1-Math.pow(1+(4/1200),-subData.id))
                                
                                                                                        return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                    
                                                                                    }
                                                                                    else if(enable==8){
                                
                                                                                        const a= (result*subData.z8)*(4/1200)
                                                                                        const b=(1-Math.pow(1+(4/1200),-subData.id))
                                
                                                                                        return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                    
                                                                                    }
                                                                                    else if(enable==9){
                                
                                                                                        const a= (result*subData.z9)*(4/1200)
                                                                                        const b=(1-Math.pow(1+(4/1200),-subData.id))
                                
                                                                                        return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                    
                                                                                    }
                                                                                    else if(enable==10){
                                
                                                                                        const a= (result*subData.z10)*(4/1200)
                                                                                        const b=(1-Math.pow(1+(4/1200),-subData.id))
                                
                                                                                        return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                    
                                                                                    }
                                                                                    else if(enable==11){
                                
                                                                                        const a= (result*subData.z11)*(4/1200)
                                                                                        const b=(1-Math.pow(1+(4/1200),-subData.id))
                                
                                                                                        return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                    
                                                                                    }
                                                                                    else if(enable==12){
                                
                                                                                        const a= (result*subData.z12)*(4/1200)
                                                                                        const b=(1-Math.pow(1+(4/1200),-subData.id))
                                
                                                                                        return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                    
                                                                                    }
    
                                                                                }
                                                                                return null;
                                                                            })()
    
                                                                        }
                                                                        </Text>
    
    
                                                                </View>
                                                        
                                                            </View>
                                                    
                                                    </View>
                                                    );
                                                })
                                            )
                                        }
                                     
                                    } else {
                                        return(
                                           
                                            dummyData.OfoghZarib.map((subData, index) => {
                                                return (
                                                <View
                                                    key={index}
                                                    style={{
                                                        marginTop:5
                                                    }}
                                                >

                                                    {/* ///sub Names */}

                                                
                                                        <View>
                                                            <View
                                                                key={index}
                                                                style={{
                                                                    width:'100%',
                                                                    // marginTop:2
                                                                }}>
                                                                    
                                                                    <View style={{
                                                                        flexDirection:'row',
                                                                        alignItems:'center',
                                                                        // justifyContent:'space-between'
                                                                    }}>

                                                                        <Text key={subData.id} style={{ ...FONTS.h4,marginLeft:15,color:COLORS.dark,
                                                                            lineHeight: 20 * 1.5,width:"20%"
                                                                            }}>
                                                                        {subData.title}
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
                                                                            // paddingHorizontal:SIZES.base
                                                                        }}>
                                                                            
                                                                            {/* {Mosharekati.map(({id,average},index)=>( */}
                                                                            <Text key={index}  style={{
                                                                                    ...FONTS.h3,
                                                                                    letterSpacing:1,
                                                                                    color:COLORS.dark
                                                                                }}>{
                                                                                    
                                                                                    (() => {

                                                                                        if (enable!==0){
                                                                                            
                                                                                            // if month === 4
                                                                                            if(enable==1){
                                                                                                return( (result*subData.z1).toFixed(0).toString().replace(/\s?/g, '')
                                                                                                .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                                        
                                                                                            }

                                                                                            // if month === 6
                                                                                            else if(enable==2){
                                                                                                return( (result*subData.z2).toFixed(0).toString().replace(/\s?/g, '')
                                                                                                .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim()
                                )
                                                                                            }

                                                                                            // if month === 8
                                                                                            else if(enable==3){
                                                                                                return((result*subData.z3).toFixed(0).toString().replace(/\s?/g, '')
                                                                                                .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                                                
                                                                                            }

                                                                                            // if month === 9
                                                                                            else if(enable==4){
                                                                                                return((result*subData.z4).toFixed(0).toString().replace(/\s?/g, '')
                                                                                                .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                                                
                                                                                            }
                                                                                            else if(enable==5){
                                                                                                return((result*subData.z5).toFixed(0).toString().replace(/\s?/g, '')
                                                                                                .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                                                
                                                                                            }
                                                                                            else if(enable==6){
                                                                                                return((result*subData.z6).toFixed(0).toString().replace(/\s?/g, '')
                                                                                                .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                                                
                                                                                            }
                                                                                            else if(enable==7){
                                                                                                return((result*subData.z7).toFixed(0).toString().replace(/\s?/g, '')
                                                                                                .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                                                
                                                                                            }
                                                                                            else if(enable==8){
                                                                                                return((result*subData.z8).toFixed(0).toString().replace(/\s?/g, '')
                                                                                                .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                                                
                                                                                            }
                                                                                            else if(enable==9){
                                                                                                return((result*subData.z9).toFixed(0).toString().replace(/\s?/g, '')
                                                                                                .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                                                
                                                                                            }
                                                                                            else if(enable==10){
                                                                                                return((result*subData.z10).toFixed(0).toString().replace(/\s?/g, '')
                                                                                                .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                                                
                                                                                            }
                                                                                            else if(enable==11){
                                                                                                return((result*subData.z11).toFixed(0).toString().replace(/\s?/g, '')
                                                                                                .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                                                
                                                                                            }
                                                                                            else if(enable==12){
                                                                                                return((result*subData.z12).toFixed(0).toString().replace(/\s?/g, '')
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

                                                                            if (enable!=null){
                                                                                
                                                                                // if month === 4
                                                                                if(enable==1){

                                                                                    const a= (result*subData.z1)*(4/1200)
                                                                                    const b=(1-Math.pow(1+(4/1200),-subData.id))
                            
                                                                                    return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                
                                                                                }

                                                                                // if month === 6
                                                                                else if(enable==2){
                            
                                                                                    const a= (result*subData.z2)*(4/1200)
                                                                                    const b=(1-Math.pow(1+(4/1200),-subData.id))
                            
                                                                                    return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                
                                                                                }

                                                                                // if month === 8
                                                                                else if(enable==3){
                            
                                                                                    const a= (result*subData.z3)*(4/1200)
                                                                                    const b=(1-Math.pow(1+(4/1200),-subData.id))
                            
                                                                                    return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                
                                                                                }

                                                                                // if month === 9
                                                                                else if(enable==4){
                            
                                                                                    const a= (result*subData.z4)*(4/1200)
                                                                                    const b=(1-Math.pow(1+(4/1200),-subData.id))
                            
                                                                                    return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                
                                                                                }

                                                                                else if(enable==5){
                            
                                                                                    const a= (result*subData.z5)*(4/1200)
                                                                                    const b=(1-Math.pow(1+(4/1200),-subData.id))
                            
                                                                                    return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                
                                                                                }
                                                                                else if(enable==6){
                            
                                                                                    const a= (result*subData.z6)*(4/1200)
                                                                                    const b=(1-Math.pow(1+(4/1200),-subData.id))
                            
                                                                                    return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                
                                                                                }
                                                                                else if(enable==7){
                            
                                                                                    const a= (result*subData.z7)*(4/1200)
                                                                                    const b=(1-Math.pow(1+(4/1200),-subData.id))
                            
                                                                                    return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                
                                                                                }
                                                                                else if(enable==8){
                            
                                                                                    const a= (result*subData.z8)*(4/1200)
                                                                                    const b=(1-Math.pow(1+(4/1200),-subData.id))
                            
                                                                                    return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                
                                                                                }
                                                                                else if(enable==9){
                            
                                                                                    const a= (result*subData.z9)*(4/1200)
                                                                                    const b=(1-Math.pow(1+(4/1200),-subData.id))
                            
                                                                                    return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                
                                                                                }
                                                                                else if(enable==10){
                            
                                                                                    const a= (result*subData.z10)*(4/1200)
                                                                                    const b=(1-Math.pow(1+(4/1200),-subData.id))
                            
                                                                                    return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                
                                                                                }
                                                                                else if(enable==11){
                            
                                                                                    const a= (result*subData.z11)*(4/1200)
                                                                                    const b=(1-Math.pow(1+(4/1200),-subData.id))
                            
                                                                                    return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                
                                                                                }
                                                                                else if(enable==12){
                            
                                                                                    const a= (result*subData.z12)*(4/1200)
                                                                                    const b=(1-Math.pow(1+(4/1200),-subData.id))
                            
                                                                                    return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                
                                                                                }

                                                                            }
                                                                            return null;
                                                                        })()

                                                                    }
                                                                    </Text>


                                                            </View>
                                                    
                                                        </View>
                                                
                                                </View>
                                                );
                                            })
                                        )
                                        
                                    }
                            })()  
                        }



                       

                    </Animated.View>

                
            
                </ScrollView>
            
            </View>
            </ImageBackground>
        </View>
    )
}

export default Ofogh