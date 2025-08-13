/* eslint-disable react-native/no-inline-styles */
/* eslint-disable prettier/prettier */
import React from 'react';
import {
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import {COLORS,SIZES,FONTS} from '../constants'



const MonthButton=({id,title,enable,setEnable})=>{
// console.log(enable)
    return(
        <TouchableOpacity onPress={()=>setEnable(id)} style={{width:SIZES.width/6,height:35,
        backgroundColor:enable===id?COLORS.selectMounth:COLORS.lavender,
        marginTop:5,borderRadius:5,justifyContent:'center',alignItems:'center',marginHorizontal:8}}>
            <Text style={{
                ...FONTS.body3,
                color:COLORS.black
            }}>{title}</Text>
        </TouchableOpacity>
    )

}

export default MonthButton