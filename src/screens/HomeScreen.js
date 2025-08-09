import { View, Text, TouchableOpacity, Image, StyleSheet, ScrollView } from "react-native";

export default function HomeScreen(){
    return(
        <View>
            <Image source={require('../../assets/casual_dog.png')}/>
            <Text style={styles.title} >Ótimo dia!</Text>
            <Text style={styles.sub_title}>Como deseja acessar?</Text>

            <TouchableOpacity style={styles.btn_login}>
                <Image style={styles.image_google} source={require('../../assets/Google.png')}/>
                <Text style={styles.text_acess}>Faça seu login</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.btn_opcoes}>
                <Text style={styles.text_opcoes}>Outras Opções</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container:{
        alignItems: 'center',
        justifyContent: 'center',

    },

    title:{
        fontSize:40,
        fontWeight: 'bold',
        fontFamily: 'Poppins-Black',
        alignSelf: 'center',
        textAlign: 'center',
        justifyContent: 'center'
    },

    image_google:{
        width:30,
        height:30,
        justifyContent:'center',
        backgroundColor:'#fff',
        borderRadius:2,
        alignContent:'center',
        alignSelf:'center',
        Gap: 20

    },

    sub_title:{
        fontSize:20,
        fontFamily: 'Poppins',
        alignSelf: 'center',
        marginBottom:8,
        marginEnd:8
    },

    btn_login:{
        marginTop:20,
        backgroundColor: '#2cb859',
        padding:20,
        alignItems: 'center',
        justifyContent: 'center',
        height: 70,
        width:400,
        borderRadius:6, 
        flexDirection: 'row',
        marginBottom:20,
        gap: 38
    },

    btn_opcoes:{
        borderColor:'#2cb859',  
        alignItems: 'center',
        justifyContent: 'center',
        height: 70,
        width:400,
        borderRadius:6,
        borderWidth:1,     
    },

    text_acess:{
        fontFamily: 'Poppins-Black',
        fontSize:20,
        color:'#fff',
        alignItems: 'center',
        justifyContent: 'center',
        alignSelf: 'center'
    },
    text_opcoes:{
        fontFamily: 'Poppins-Black',
        fontSize:20,
        alignItems: 'center',
        justifyContent: 'center',
        alignSelf: 'center'
    },

})
