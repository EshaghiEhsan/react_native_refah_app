/* eslint-disable react-native/no-inline-styles */
/* eslint-disable prettier/prettier */
import React,{useState} from 'react';
import {
  Text,
  TouchableOpacity,
  View,
  Pressable,
  StyleSheet
} from 'react-native';

import {COLORS,SIZES,FONTS} from '../constants'



const RadioButton=({data,onSelect,radioStyle})=>{


    const [userOption, setUserOption] = useState(1);
    const selectHandler = (id) => {
      onSelect(id);
      setUserOption(id);
    };

    return(
        <View style={{...radioStyle}}>
             {data.map((item,index) => {
                return (
                <TouchableOpacity key={index} style={{flexDirection:'row',alignItems:'center',marginTop:8,marginHorizontal:8}} 
                    onPress={() => selectHandler(item.id)}>
                    <View style={{width:15,height:15,borderColor:COLORS.black,borderRadius:30,borderWidth:1
                        ,alignItems:'center',justifyContent:'center'}}>
                      <View 
                       style={item.id === userOption ? styles.selected : styles.unSelected} >
                      </View>
                    </View>
                    <Text style={{...FONTS.body3,color:COLORS.dark}}> {item.value}</Text>
                </TouchableOpacity>
                );
            })}
        </View>
    )
}

const styles = StyleSheet.create({
   selected:{
        width:11,
        height:11,
        borderRadius:30,
        backgroundColor:COLORS.fandango,
        padding:2,
   },
   unSelected:{
        backgroundColor:null
   }
   
});

export default RadioButton