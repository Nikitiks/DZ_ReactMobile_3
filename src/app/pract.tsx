import {Text, View, TextInput, Button, SectionList, Image} from "react-native";
import { Dropdown } from 'react-native-element-dropdown'
import { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";

interface Person{
    name:string
    class:string,
    strength:string,
    image:string
}

interface ItemDropDown{
    label:string,
    value:string
}

const Pract=()=>{

    const images:Record<string,any>=
    {
        "image_1":require("../../assets/images/image_1.jpg"),
        "image_2":require("../../assets/images/image_2.jpg"),
        "image_3":require("../../assets/images/image_3.jpg"),
    }
    
    const groupPersons = (persons:Person[]) =>{
        const grouped = persons.reduce((acc,person)=>{
            const key = person.class || "No class"
            if(!acc[key]){
                acc[key] = []
            }
            acc[key].push(person)
            return acc;
        },{} as Record<string,Person[]>)

        return Object.entries(grouped)
        .sort(([a],[b])=> a.localeCompare(b) )
        .map(([className , data])=>({
            title:className,
            data:data
        }))
    }

    const itemsDropDown:ItemDropDown[] =[
        {label:'charmander', value:"image_1"},
        {label:"wartortle",value:"image_2"},
        {label:"bulbasaur",value:"image_3"}
    ]

    const [person,setPerson] = useState<Person>({
        name:"",
        class:"",
        strength:"",
        image:""
    });
    const [persons,setPersons] = useState<Person[]>([])

    const handleAddPerson =()=>{
        if(!person.name.trim() || !person.class.trim() || !person.strength.trim()){
            return;
        }

        const newPerson:Person = {
            name: person.name,
            class: person.class,
            strength: person.strength,
            image: person.image ? person.image : ""
        }

        console.log(newPerson)
        setPersons((prev)=>[...prev, newPerson])

        setPerson({
            name:"",
            class:"",
            strength:"",
            image:""
        });
    }

    return(

        <SafeAreaView style={{padding:20,flex:1}}>
            <View style={{marginTop:0}}>
                <Text style={{fontWeight:"bold"}}>Name: </Text>
                <TextInput style={{ borderWidth: 1, marginBottom: 10, padding: 8 }} value={person.name} onChangeText={(i)=>setPerson((prev)=>({...prev, name:i}))} placeholder="Enter name..."></TextInput>

                <Text style={{fontWeight:"bold"}}>Class: </Text>
                <TextInput style={{ borderWidth: 1, marginBottom: 10, padding: 8 }} value={person.class} onChangeText={(i)=>setPerson((prev)=>({...prev, class:i}))} placeholder="Enter class..."></TextInput>

                <Text style={{fontWeight:"bold"}}>Strength: </Text>
                <TextInput keyboardType="numeric" style={{ borderWidth: 1, marginBottom: 10, padding: 8 }} value={person.strength} onChangeText={(i)=>setPerson((prev)=>({...prev, strength:i}))} placeholder="Enter strength..."></TextInput>

                <Text style={{fontWeight:"bold"}}>Select image: </Text>
                <Dropdown style={{height: 50, borderWidth:2, borderRadius:8}} data={itemsDropDown} labelField={"label"} valueField={"value"} value={person.image} placeholder="Select image" onChange={(i) => {
                    setPerson((prev)=>({...prev, image:i.value}))
                }}/>

                
                <Button title="Add person" onPress={()=>handleAddPerson()} />
            </View>

            
            <View style={{width:"100%", height:"60%" ,marginTop:0}}>
                <SectionList
                    scrollEnabled
                    sections={groupPersons(persons)}
                    keyExtractor={(item,index)=> item.name+index}
                    renderSectionHeader={({section})=>(
                        <Text style={{
                            fontSize: 18,
                            fontWeight: 'bold',
                            backgroundColor: '#e0e0e0',
                            padding: 8,
                            marginTop: 10,
                            borderRadius: 6
                        }}>
                            Class: {section.title} ({section.data.length})
                        </Text>
                )}
                    renderItem={({item}) => (
                        <View style={{width:300, height:150 ,marginTop:5}}>
                            <Image style={{height: '50%'}}
                            resizeMode="contain" source={images[item.image]}></Image>
                            <Text style={{fontSize: 16}}>Name: {item.name}</Text>
                            <Text style={{fontSize: 16}}>Class: {item.class}</Text>
                            <Text style={{fontSize: 16}}>Strength: {item.strength}</Text>
                        </View>
                    )}
                    ListEmptyComponent={<Text>Список пуст</Text>}
                />
            </View>
            
        </SafeAreaView>
    )
}

export default Pract;