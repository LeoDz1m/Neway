import { View, Text, StyleSheet, Image } from "react-native";
import {useState} from 'react'
import {Input} from '../components/input'
import {Button} from '../components/button'
import {typography} from '../globalstyles/fonts'
import Logo from "../imagens/neway2.png"



export default function Home() {

const [email, setEmail] = useState("");
const [senha, setSenha] = useState("");

  return (
    <View style={styles.container}> 
      <View style={styles.header}>

        <Text style={typography.principal}>Cadastro</Text>

      </View>
      <View style={styles.boxtop}>
        <Image source={Logo} style={{width: 200, height: 180}}></Image>

        <Text style={typography.principal}> Bem vindo!!</Text></View>

      <View style={styles.boxmid}>
      <Input
      label="Email"
      placeholder="Digite seu Email!"
      value={email}
      onChangeText={setEmail}
      width="80%"

      />

      <Input
      label="Senha"
      value={senha}
      onChangeText={setSenha}
      width="80%"
  
      />
      </View>
      <View style={styles.boxbottom}>
        <Button width= "80%"  variant='secundaria'>
          <Text style={[typography.principal, {color: 'blue'}]}>Login</Text>
          </Button>

          <Button width= "80%">
          <Text style={ [typography.principal, {color: 'white'}]}>Cadastro</Text>
          </Button>

          
          </View>  
    </View>
  );
};


const styles = StyleSheet.create({
  container:{
    flex: 1,
    

  },
    header:{
      flex: 0.4,
      alignItems: 'center',
      justifyContent: "center",
      paddingTop: 30, 
      boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.25)',
      backgroundColor: '#f2f2f2',

    },
      boxtop:{
        flex: 1,
        justifyContent: "center",
        alignContent: 'center',
        backgroundColor: '#f2f2f2',
        


      },
        boxmid:{
        flex: 1,
        backgroundColor: '#f2f2f2', 
        alignItems: "center",
        justifyContent: 'center',
        
       

        },
          boxbottom:{ 
            flex: 1,
            gap: 20,
            alignItems: "center",
            justifyContent: 'center',
            backgroundColor: '#f2f2f2',

          }
})