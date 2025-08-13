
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
    {id:6,name:"شش ماه"},
    {id:9,name:"نه ماه"},
    
]

const HomeScreen=({navigation})=>{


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

    const handleEtabarsanji=(text)=>{
        SetEtebarSanji(text)
    }



   

    return(

        <View style={{
            flex:1,
            // backgroundColor:COLORS.black
        }}>
            <Header text={'سیاست‌های اعتباری'} navigation={navigation}/>
            <ImageBackground source={images.backgroundLogo} resizeMode='cover' imageStyle={{opacity:0.05}} style={{flex:1}}>

            <View style={{
                flex:1,
                opacity:1,
                paddingHorizontal:SIZES.radius,
                paddingVertical:SIZES.padding,
            }}>
           
                <View style={{
                    flexDirection:'row',
                    alignItems:'center',
                    justifyContent:'space-between',
                    
                    // backgroundColor:COLORS.dark,
                    width:"100%",
                    // marginRight:50
                    
                }}>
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
                    flexDirection:'row',
                    alignItems:'center',
                    // justifyContent:'flex-start',
                    marginTop:10,
                    // backgroundColor:COLORS.error
                }}>
                    <View style={{
                        flexDirection:'row',
                        alignItems:'center',
                        // justifyContent:'space-around',
                        width:"30%",
                        left:0,
                        marginTop:10,
                        //   backgroundColor:COLORS.dark
                    }}>

                        <Text style={{
                            marginEnd:5,
                            ...FONTS.body4,
                            color:COLORS.dark
                        }}
                        >
                        اعتبارسنجی
                        </Text>
                    
                        <InputComponent
                            containerStyle={{
                                borderRadius:SIZES.radius,
                                width:SIZES.width/7,
                                // marginHorizontal:4
                                // backgroundColor:COLORS.error,
                            }}
                            // placeholder="میانگین را وارد کنید"
                            onChange={(text) => handleEtabarsanji(text)}
                            maxLength={2}
                            value={etebarSanji}
                            keyboardType='numeric'

                        />

                    </View>

                    <View style={{
                        marginTop:10,
                        // backgroundColor:COLORS.error,
                        // marginHorizontal:25,
                        width:"70%",
                        // marginStart:20
                        alignItems:'flex-end'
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
                    
                }}
                contentContainerStyle={{
                    paddingVertical:SIZES.radius
                }}>

                    <Animated.View
                        ref={ref}
                        layout={Layout.easing()}
                        style={{
                            flex: 1,
                            // backgroundColor: '#fff',
                            justifyContent: 'center',
                            // marginTop:SIZES.radius

                        }}
                    >
                        
                        {dummyData.plans.map(({ id,name,subName }, index) => {
                            return (
                            <View
                                key={name}
                            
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
                                            {name}
                                    </Text>

                                </TouchableOpacity>

                                {/* ///sub Names */}

                                {index === currentIndex && (
                                    <View style={{ marginTop: 10,}}>
                                    {subName.map((subName,index1) => (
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

                                            
                                                
                                                <Text key={subName.id} style={{ fontSize: 15,marginLeft:20,color:COLORS.dark,
                                                    lineHeight: 20 * 1.5,
                                                    }}>
                                                {subName.title}
                                                </Text>

                                                

                                                <View style={{
                                                    width:"78%",
                                                    height:40,
                                                    borderColor:COLORS.dark,
                                                    // backgroundColor:COLORS.error,
                                                    justifyContent:'center',
                                                    borderWidth:0.8,
                                                    borderTopColor:COLORS.light,
                                                    borderEndColor:COLORS.lavender,
                                                    borderStartColor:COLORS.periwinkle,
                                                    borderBottomColor:COLORS.periwinkle,
                                                    
                                                    marginTop:3,
                                                    paddingHorizontal:SIZES.base
                                                }}>
                                                    
                                                    {/* {Mosharekati.map(({id,average},index)=>( */}
                                                    <Text key={index1}  style={{
                                                            ...FONTS.body3,
                                                            letterSpacing:1,
                                                            color:COLORS.dark
                                                        }}>{
                                                            
                                                            (() => {

                                                                /////// مشارکتی

                                                                if (index===0&&selectedItemDropdown!=null){

                                                                    if(selectedItemDropdown.id==2){
                                                                        return( (result*subName.z0*etebarSanji/100).toFixed(0).toString().replace(/\s?/g, '')
                                                                        .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                    
                                                                    }
                                                                    
                                                                    else if(selectedItemDropdown.id==3){
                                                                        return( (result*subName.z1*etebarSanji/100).toFixed(0).toString().replace(/\s?/g, '')
                                                                        .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                    

                                                                    }else if(selectedItemDropdown.id==4){
                                                                        return( (result*subName.z2*etebarSanji/100).toFixed(0).toString().replace(/\s?/g, '')
                                                                        .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim()
        )
                                                                    
                                                                    }else if(selectedItemDropdown.id==5){
                                                                        return((result*subName.z3*etebarSanji/100).toFixed(0).toString().replace(/\s?/g, '')
                                                                        .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                        

                                                                    }else if(selectedItemDropdown.id==6){
                                                                        return((result*subName.z4*etebarSanji/100).toFixed(0).toString().replace(/\s?/g, '')
                                                                        .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                        
                                                                    }else if(selectedItemDropdown.id==9){
                                                                        return((result*subName.z5*etebarSanji/100).toFixed(0).toString().replace(/\s?/g, '')
                                                                        .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                        
                                                                    }

                                                                    ///// خرید دین

                                                                }else if (index===1&&selectedItemDropdown!=null){

                                                                    if(selectedItemDropdown.id==2){
                                                                        return( (result*subName.z0*etebarSanji/100).toFixed(0).toString().replace(/\s?/g, '')
                                                                        .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())

                                                                    }
                                                                    else if(selectedItemDropdown.id==3){
                                                                        return( (result*subName.z1*etebarSanji/100).toFixed(0).toString().replace(/\s?/g, '')
                                                                        .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                    

                                                                    }else if(selectedItemDropdown.id==4){
                                                                        return( (result*subName.z2*etebarSanji/100).toFixed(0).toString().replace(/\s?/g, '')
                                                                        .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim()
        )
                                                                    
                                                                    }else if(selectedItemDropdown.id==5){
                                                                        return((result*subName.z3*etebarSanji/100).toFixed(0).toString().replace(/\s?/g, '')
                                                                        .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                        

                                                                    }else if(selectedItemDropdown.id==6){
                                                                        return((result*subName.z4*etebarSanji/100).toFixed(0).toString().replace(/\s?/g, '')
                                                                        .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                        
                                                                    }else if(selectedItemDropdown.id==9){
                                                                        return((result*subName.z5*etebarSanji/100).toFixed(0).toString().replace(/\s?/g, '')
                                                                        .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                        
                                                                    }

                                                                    /////// مبادله ای تجاری

                                                                }else if (index===2&&selectedItemDropdown!=null){

                                                                    if(selectedItemDropdown.id==2){
                                                                        return( (result*subName.z0*etebarSanji/100).toFixed(0).toString().replace(/\s?/g, '')
                                                                        .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())

                                                                    }
                                                                    else if(selectedItemDropdown.id==3){
                                                                        return( (result*subName.z1*etebarSanji/100).toFixed(0).toString().replace(/\s?/g, '')
                                                                        .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                    

                                                                    }else if(selectedItemDropdown.id==4){
                                                                        return( (result*subName.z2*etebarSanji/100).toFixed(0).toString().replace(/\s?/g, '')
                                                                        .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim()
        )
                                                                    
                                                                    }else if(selectedItemDropdown.id==5){
                                                                        return((result*subName.z3*etebarSanji/100).toFixed(0).toString().replace(/\s?/g, '')
                                                                        .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                        

                                                                    }else if(selectedItemDropdown.id==6){
                                                                        return((result*subName.z4*etebarSanji/100).toFixed(0).toString().replace(/\s?/g, '')
                                                                        .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                        
                                                                    }else if(selectedItemDropdown.id==9){
                                                                        return((result*subName.z5*etebarSanji/100).toFixed(0).toString().replace(/\s?/g, '')
                                                                        .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                        
                                                                    }
                                                                    
                                                                }

                                                                //////// مبادله ای غیر تجاری

                                                                else if (index===3&&selectedItemDropdown!=null){

                                                                    if(selectedItemDropdown.id==3){
                                                                        return( (result*subName.z1).toFixed(0).toString().replace(/\s?/g, '')
                                                                        .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                    

                                                                    }else if(selectedItemDropdown.id==4){
                                                                        return( (result*subName.z2).toFixed(0).toString().replace(/\s?/g, '')
                                                                        .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim()
        )
                                                                    
                                                                    }else if(selectedItemDropdown.id==5){
                                                                        return((result*subName.z3).toFixed(0).toString().replace(/\s?/g, '')
                                                                        .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                        

                                                                    }else if(selectedItemDropdown.id==6){
                                                                        return((result*subName.z4).toFixed(0).toString().replace(/\s?/g, '')
                                                                        .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                        
                                                                    }else if(selectedItemDropdown.id==9){
                                                                        return((result*subName.z5).toFixed(0).toString().replace(/\s?/g, '')
                                                                        .replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                                        
                                                                    }
                                                                    
                                                                }
                                                                
                                                                return null;
                                                            })()


                                                            }
                                                    </Text>
                                                </View>

                                            </View>

                                            <Text style={{
                                                ...FONTS.body6,
                                                color:COLORS.dark,
                                                marginStart:90,
                                                marginTop:-4,
                                                fontWeight:'bold'
                                            }}>
                                            {
                                                (() => {

                                                    const fix = (a =>
                                                        (a.toString().match(/e/) ? Number(a.toString().match(/[^e]*/)[0]) : a).toFixed(0)
                                                      );

                                                      //////  مشارکتی


                                                      if (index===0&&selectedItemDropdown!=null){

                                                        if(selectedItemDropdown.id==2){

                                                            const a= (result*subName.z0*etebarSanji/100)*23*subName.id/1200

                                                            return("سود تسهیلات : "+fix(a).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                           
                                                        }

                                                        else if(selectedItemDropdown.id==3){

                                                            const a= (result*subName.z1*etebarSanji/100)*23*subName.id/1200

                                                            return("سود تسهیلات : "+fix(a).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                           
                                                        }else if(selectedItemDropdown.id==4){

                                                            const a= (result*subName.z2*etebarSanji/100)*23*subName.id/1200

                                                            return("سود تسهیلات : "+fix(a).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                           
                                                        }else if(selectedItemDropdown.id==5){
                                                            const a= (result*subName.z3*etebarSanji/100)*23*subName.id/1200

                                                            return("سود تسهیلات : "+fix(a).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                           

                                                        }else if(selectedItemDropdown.id==6){
                                                            const a= (result*subName.z4*etebarSanji/100)*23*subName.id/1200

                                                            return("سود تسهیلات : "+fix(a).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                           
                                                        }else if(selectedItemDropdown.id==9){
                                                            const a= (result*subName.z5*etebarSanji/100)*23*subName.id/1200

                                                            return("سود تسهیلات : "+fix(a).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                           
                                                        }
                                                        
                                                    }




                                                        /////// خرید دین

                                                     else if (index===1&&selectedItemDropdown!=null){

                                                        if(selectedItemDropdown.id==2){

                                                            const a= (result*subName.z0*etebarSanji/100)*23*subName.id/1200

                                                            return("سود تسهیلات : "+fix(a).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                           
                                                        }

                                                        else if(selectedItemDropdown.id==3){

                                                            const a= (result*subName.z1*etebarSanji/100)*23*subName.id/1200

                                                            return("سود تسهیلات : "+fix(a).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                           
                                                        }else if(selectedItemDropdown.id==4){

                                                            const a= (result*subName.z2*etebarSanji/100)*23*subName.id/1200

                                                            return("سود تسهیلات : "+fix(a).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                           
                                                        }else if(selectedItemDropdown.id==5){
                                                            const a= (result*subName.z3*etebarSanji/100)*23*subName.id/1200

                                                            return("سود تسهیلات : "+fix(a).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                           

                                                        }else if(selectedItemDropdown.id==6){
                                                            const a= (result*subName.z4*etebarSanji/100)*23*subName.id/1200

                                                            return("سود تسهیلات : "+fix(a).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                           
                                                        }else if(selectedItemDropdown.id==9){
                                                            const a= (result*subName.z5*etebarSanji/100)*23*subName.id/1200

                                                            return("سود تسهیلات : "+fix(a).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                           
                                                        }
                                                        
                                                    }

                                                        /////// مبادله ای تجاری

                                                    else if (index===2&&selectedItemDropdown!=null){

                                                        if(selectedItemDropdown.id==2){

                                                            const a= (result*subName.z0*etebarSanji/100)*(23/1200)
                                                            const b=(1-Math.pow(1+(23/1200),-subName.id))

                                                            return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                           
                                                        }

                                                        else if(selectedItemDropdown.id==3){

                                                            const a= (result*subName.z1*etebarSanji/100)*(23/1200)
                                                            const b=(1-Math.pow(1+(23/1200),-subName.id))

                                                            return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                           
                                                        }else if(selectedItemDropdown.id==4){

                                                            const a= (result*subName.z2*etebarSanji/100)*(23/1200)
                                                            const b=(1-Math.pow(1+(23/1200),-subName.id))

                                                            return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                        
                                                        }else if(selectedItemDropdown.id==5){
                                                            const a= (result*subName.z3*etebarSanji/100)*(23/1200)
                                                            const b=(1-Math.pow(1+(23/1200),-subName.id))

                                                            return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                            

                                                        }else if(selectedItemDropdown.id==6){
                                                            const a= (result*subName.z4*etebarSanji/100)*(23/1200)
                                                            const b=(1-Math.pow(1+(23/1200),-subName.id))
                                                            return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                            
                                                        }else if(selectedItemDropdown.id==9){
                                                            const a= (result*subName.z5*etebarSanji/100)*(23/1200)
                                                            const b=(1-Math.pow(1+(23/1200),-subName.id))
                                                            return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())
                                                            
                                                        }
                                                        
                                                    }

                                                    //////// مبادله ای غیر تجاری

                                                    else if (index===3&&selectedItemDropdown!=null){

                                                        if(selectedItemDropdown.id==3){

                                                            const a= (result*subName.z1)*(23/1200)
                                                            const b=(1-Math.pow(1+(23/1200),-subName.id))
                                                            return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())

                                                        }else if(selectedItemDropdown.id==4){
                                                            const a= (result*subName.z2)*(23/1200)
                                                            const b=(1-Math.pow(1+(23/1200),-subName.id))
                                                            return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())

                                                        
                                                        }else if(selectedItemDropdown.id==5){
                                                            const a= (result*subName.z3)*(23/1200)
                                                            const b=(1-Math.pow(1+(23/1200),-subName.id))
                                                            return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())


                                                        }else if(selectedItemDropdown.id==6){
                                                            const a= (result*subName.z4)*(23/1200)
                                                            const b=(1-Math.pow(1+(23/1200),-subName.id))
                                                            return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())

                                                        }else if(selectedItemDropdown.id==9){
                                                            const a= (result*subName.z5)*(23/1200)
                                                            const b=(1-Math.pow(1+(23/1200),-subName.id))
                                                            return("مبلغ هر قسط: "+fix(a/b).toString().replace(/\s?/g, '').replace(/(\d)(?=(\d{3})+$)/g, '$1,').trim())

                                                        }
                                                        
                                                    }
                                                    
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

export default HomeScreen
