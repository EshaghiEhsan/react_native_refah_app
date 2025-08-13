/* eslint-disable react-native/no-inline-styles */
/* eslint-disable prettier/prettier */
import React, { useState } from 'react';
import {
    Image,
  Text,
  TextInput,
  View,
  TouchableOpacity
} from 'react-native';

import {COLORS,SIZES,icons} from '../constants'



const Dropdown=(
    {
        data=[],
        value={},
        onSelect=()=>{}
    }
    )=>{

    const [showOption,setShowOption]=useState(false)
    
    const onSelectedItem=(val)=>{
        setShowOption(false)
        onSelect(val)
    }

    return(
        <View style={{
            width:SIZES.width/1.9,
        }}>

            <TouchableOpacity
            style={{
                backgroundColor:COLORS.periwinkle,
                padding:8,
                borderRadius:6,
                minHeight:40,
                flexDirection:'row',
                justifyContent:'space-between',
                alignItems:'center',
                // marginBottom:6,
            }}
            activeOpacity={0.8}
            onPress={()=>setShowOption(!showOption)}>
                <Text style={{
                    color:COLORS.dark,
                    fontSize:SIZES.body3
                }}>
                    {!!value?value?.name:"مدت میانگین به ماه"}
                </Text>
                <Image
                    style={{
                        transform:[{rotate:showOption?'180deg':'0deg'}],
                        width:20,
                        height:20,
                        tintColor:COLORS.dark
                    }}
                    source={icons.arrow_down_fill}
                    
                />

            </TouchableOpacity>
            {showOption&&(<View> 

                {data.map((val,index)=>{
                    return(
                        <TouchableOpacity style={{
                            backgroundColor: value!=null? value.id==val.id?COLORS.selectBackgroundDropdown:COLORS.lavender:COLORS.lavender,
                            // backgroundColor: value!=null? value.id==val.id?COLORS.fandango:COLORS.lavender:null,
                            paddingVertical:8,
                            borderRadius:4,
                            paddingHorizontal:6,
                            marginBottom:2
                        }} 
                        key={String(index)} 
                        onPress={()=>onSelectedItem(val)} >
                            <Text style={{
                                color:COLORS.dark,
                                fontSize:SIZES.body4,
                                fontWeight:'bold'
                            }}>{val.name}</Text>
                        </TouchableOpacity>
                        
                    )
                })} 
                
             </View> )}

            
        </View>
    )
}


export default Dropdown