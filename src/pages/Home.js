// 1º Importar o react
import react, {useState} from 'react'; // Importa a biblioteca React

// 02º Importar o react-native
import { View, Text, TextInput, Image, TouchableOpacity, StyleSheet  } from 'react-native'; // Importa componentes do React Native

// 03º Criar a tela
export default function Home() { // Cria a função do componente da tela Home

  //criando os states
  const [valor1, setValor1] = useState(0);
  const [valor2, setValor2] = useState(0); 
  const [resultado, setResultado] = useState(0);

function calcularTotal() {

  let total = parseFloat(valor1) + parseFloat(valor2);

  setResultado(total);
}


 return ( // Retorna o que será exibido na tela
    <View style={styles.container}> 
        <Image source={require('../../assets/calculator.png')}/> 
        <Text style={styles.titulo}>Projeto Soma</Text> 

        <TextInput style={styles.campo} onChangeText={setValor1} placeholder="Dígite um valor: "/> 
        <TextInput style={styles.campo} onChangeText={setValor2} placeholder="Dígite um valor: "/>

        <Text style={styles.subTitle}>Resultado: {resultado}</Text>

        <TouchableOpacity style={styles.botao} onPress={calcularTotal}> 
            <Text style={styles.botaoTexto}>Calcular</Text> 
        </TouchableOpacity> 
    </View> // Fecha o container
  ); // Finaliza o retorno
}

const styles = StyleSheet.create({ // Cria os estilos do aplicativo

  container:{ // Estilo do container principal
    backgroundColor: 'pink', // Cor de fundo da tela
    flex:1, // Faz ocupar toda a tela
    justifyContent:'center', // Centraliza verticalmente
    alignItems:'center' // Centraliza horizontalmente
  },

titulo:{ // Estilo do título
  fontSize:25, // Tamanho da fonte
  color:'#000000ff', // Cor do texto
  fontWeight:'bold', // Texto em negrito
  marginBottom:40, // Espaço abaixo do título
  marginTop:40 // Espaço acima do título
},

campo:{ // Estilo do campo de texto
  backgroundColor: '#f2f0eb', // Cor de fundo do campo
  fontSize:18, // Tamanho da letra
  alignItems:'center', // Alinhamento do conteúdo
  padding:15, // Espaço interno
  borderRadius:7, // Bordas arredondadas
  marginTop:20, // Espaço acima
  width:250 // Largura do campo
},

botao:{ // Estilo do botão
  backgroundColor:'#000000ff', // Cor de fundo do botão
  alignItems:'center', // Centraliza conteúdo
  padding:15, // Espaço interno
  borderRadius:7, // Bordas arredondadas
  marginTop:20, // Espaço acima
  width:250 // Largura do botão
},

botaoTexto:{ // Estilo do texto do botão
  color:'#fff', // Cor do texto (branco)
  fontSize:18, // Tamanho da fonte
  fontWeight:'700' // Peso da fonte (negrito)
},

subTitle:{ // Estilo do texto de resultado
  fontSize:20, // Tamanho da fonte
  color:'#000000ff', // Cor do texto
  fontWeight:'bold', // Texto em negrito
  marginBottom:40, // Espaço abaixo
  marginTop:40 // Espaço acima
}

})