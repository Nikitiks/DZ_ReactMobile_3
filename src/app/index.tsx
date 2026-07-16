import { View, Text, StyleSheet } from "react-native";

const HomeScreen=()=>{
    return(
        <View style={styles.screen}>
            <View style={styles.body}>
                <View style={[styles.light,styles.red]}>
                    <Text style={styles.text}>STOP</Text>
                </View>
                <View style={[styles.light,styles.yellow]}>
                    <Text style={styles.text}>READY</Text>
                </View>
                <View style={[styles.light,styles.green]}>
                    <Text style={styles.text}>GO</Text>
                </View>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    screen:{
        flex:1,
        backgroundColor:"#f0f0f0",
        alignItems:"center",
        justifyContent:'center',

    },
    body:{
        backgroundColor:"#333333",
        alignItems:"center",
        borderRadius:20,
        padding:20
    },
    light:{
        width: 90,
        height: 90,
        borderRadius: 45,
        alignItems:"center",
        justifyContent:'center',
        marginVertical: 10
    },
    red:{
        backgroundColor:"#ff0000"
    },
    yellow:{
        backgroundColor:"#ff0"
    },
    green:{
        backgroundColor:"#00ff0d99"
    },

    text:{
        textAlign:"center",
        color:'#f5f5f5',
        fontWeight:"bold"
    }
})

export default HomeScreen;
