import {StyleSheet, StatusBar} from 'react-native';

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        marginTop: StatusBar.currentHeight || 0,
        backgroundColor: '#ffffff',
    },
    contato: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 10,
        paddingHorizontal: 14,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    imagem: {
        width: 46,
        height: 46,
        borderRadius: 23,
        marginRight: 12,
        backgroundColor: '#d4d4d4',
    },
    infoContato: {
        flex: 1,
    },
    linhaTopo: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    nome: {
        fontSize: 16,
        fontWeight: '600',
        color: '#202020',
    },
    horario: {
        fontSize: 12,
        color: '#889095',
    },
    mensagem: {
        marginTop: 3,
        fontSize: 13,
        color: '#778086',
    },

});
