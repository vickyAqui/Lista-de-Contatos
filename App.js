import {View, FlatList, Text, Image} from 'react-native';
import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';
import {styles} from './src/styles/style';
import DATA from './src/database/DATA.json';

const Item = ({nome, img, horario, mensagem}) => (
  <View style={styles.contato}>
    <Image source={{uri: img}} style={styles.imagem} />

    <View style={styles.infoContato}>
      <View style={styles.linhaTopo}>
        <Text style={styles.nome}>{nome}</Text>
        <Text style={styles.horario}>{horario}</Text>
      </View>
      <Text style={styles.mensagem}>{mensagem}</Text>
    </View>
  </View>
);

const App = () => (
  <SafeAreaProvider>
    <SafeAreaView style={styles.container}>
      <FlatList
        data={DATA}
        renderItem={({item}) => (
          <Item
            nome={item.nome}
            img={item.img}
            horario={item.horario}
            mensagem={item.mensagem}
          />
        )}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  </SafeAreaProvider>
);

export default App;