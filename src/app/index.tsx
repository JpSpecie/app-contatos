import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

function ContatosApiScreen() {
  const [contatos, setContatos]     = useState<any[]>([]);
  const [filtrados, setFiltrados]   = useState<any[]>([]);
  const [busca, setBusca]           = useState('');
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro]             = useState<string | null>(null);

  const cores = ['#6C63FF', '#FF6584', '#43C59E', '#F7A44A', '#5B8DEF'];
  const getIniciais = (nome: string) =>
    nome.split(' ').slice(0, 2).map((n) => n[0]).join('').toUpperCase();

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((r) => r.json())
      .then((data) => { setContatos(data); setFiltrados(data); setCarregando(false); })
      .catch(() => { setErro('Erro ao carregar contatos.'); setCarregando(false); });
  }, []);

  useEffect(() => {
    setFiltrados(
      contatos.filter((c) =>
        c.name.toLowerCase().includes(busca.toLowerCase()) ||
        c.email.toLowerCase().includes(busca.toLowerCase())
      )
    );
  }, [busca, contatos]);

  if (carregando) return (
    <View style={s.centro}>
      <ActivityIndicator size="large" color="#6C63FF" />
      <Text style={s.textoInfo}>Carregando contatos...</Text>
    </View>
  );

  if (erro) return (
    <View style={s.centro}><Text style={{ color: '#FF6584' }}>{erro}</Text></View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: '#F0F0F7' }}>
      <View style={[s.header, { backgroundColor: '#6C63FF' }]}>
        <Text style={s.headerTitulo}>📋 Contatos da API</Text>
        <Text style={s.headerSub}>{filtrados.length} contatos encontrados</Text>
      </View>
      <TextInput
        style={s.busca}
        placeholder="Buscar por nome ou e-mail..."
        placeholderTextColor="#999"
        value={busca}
        onChangeText={setBusca}
      />
      <ScrollView contentContainerStyle={s.lista}>
        {filtrados.map((item, index) => (
          <View key={String(item.id)} style={s.card}>
            <View style={[s.avatar, { backgroundColor: cores[index % cores.length] }]}>
              <Text style={s.avatarTxt}>{getIniciais(item.name)}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={s.cardNome}>{item.name}</Text>
              <Text style={s.cardEmail}>{item.email}</Text>
              <Text style={s.cardTel}>{item.phone}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

function FirebaseScreen() {
  const [nome, setNome]         = useState('');
  const [email, setEmail]       = useState('');
  const [telefone, setTelefone] = useState('');
  const [contatos, setContatos] = useState<any[]>([]);
  const [salvando, setSalvando] = useState(false);
  const [aviso, setAviso]       = useState('');

  const adicionarContato = () => {
    if (!nome.trim() || !email.trim()) {
      setAviso('Nome e e-mail são obrigatórios.');
      return;
    }
    setSalvando(true);
    setTimeout(() => {
      setContatos((prev) => [
        ...prev,
        { id: Date.now().toString(), nome: nome.trim(), email: email.trim(), telefone: telefone.trim() }
      ]);
      setNome(''); setEmail(''); setTelefone('');
      setAviso('✅ Contato adicionado!');
      setSalvando(false);
    }, 600);
  };

  const removerContato = (id: string) =>
    setContatos((prev) => prev.filter((c) => c.id !== id));

  const getIniciais = (n: string) =>
    n.split(' ').slice(0, 2).map((x) => x[0]).join('').toUpperCase();

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#F0F0F7' }} keyboardShouldPersistTaps="handled">
      <View style={[s.header, { backgroundColor: '#FF6584' }]}>
        <Text style={s.headerTitulo}>🔥 Firebase Contatos</Text>
        <Text style={s.headerSub}>Adicionar e gerenciar</Text>
      </View>
      <View style={s.form}>
        <Text style={s.formTitulo}>Novo Contato</Text>
        {aviso ? <View style={s.avisoBox}><Text style={s.avisoTxt}>{aviso}</Text></View> : null}
        <TextInput style={s.input} placeholder="Nome completo *" placeholderTextColor="#AAA" value={nome} onChangeText={setNome} />
        <TextInput style={s.input} placeholder="E-mail *" placeholderTextColor="#AAA" value={email} onChangeText={setEmail} autoCapitalize="none" />
        <TextInput style={s.input} placeholder="Telefone" placeholderTextColor="#AAA" value={telefone} onChangeText={setTelefone} />
        <TouchableOpacity style={[s.botao, salvando && { opacity: 0.6 }]} onPress={adicionarContato} disabled={salvando}>
          {salvando ? <ActivityIndicator color="#FFF" /> : <Text style={s.botaoTxt}>+ Adicionar Contato</Text>}
        </TouchableOpacity>
      </View>
      <Text style={s.listaTitulo}>Contatos ({contatos.length})</Text>
      {contatos.length === 0
        ? <Text style={s.vazio}>Nenhum contato adicionado ainda.</Text>
        : <View style={{ paddingHorizontal: 16, paddingBottom: 40 }}>
            {contatos.map((item) => (
              <View key={item.id} style={s.card}>
                <View style={[s.avatar, { backgroundColor: '#FF6584' }]}>
                  <Text style={s.avatarTxt}>{getIniciais(item.nome)}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={s.cardNome}>{item.nome}</Text>
                  <Text style={s.cardEmail}>{item.email}</Text>
                  {item.telefone ? <Text style={s.cardTel}>{item.telefone}</Text> : null}
                </View>
                <TouchableOpacity onPress={() => removerContato(item.id)} style={s.btnDel}>
                  <Text style={{ color: '#FF6584', fontWeight: '700' }}>✕</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
      }
      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

export default function App() {
  const [aba, setAba] = useState('api');

  return (
    <View style={s.appContainer}>
      <View style={{ flex: 1 }}>
        {aba === 'api' ? <ContatosApiScreen /> : <FirebaseScreen />}
      </View>
      <View style={s.tabBar}>
        <TouchableOpacity style={[s.tab, aba === 'api' && s.tabAtiva]} onPress={() => setAba('api')}>
          <Text style={s.tabIcone}>📋</Text>
          <Text style={[s.tabTxt, aba === 'api' && s.tabTxtAtivo]}>Contatos API</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[s.tab, aba === 'firebase' && s.tabAtiva]} onPress={() => setAba('firebase')}>
          <Text style={s.tabIcone}>🔥</Text>
          <Text style={[s.tabTxt, aba === 'firebase' && s.tabTxtAtivo]}>Firebase</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  appContainer:  { flex: 1, backgroundColor: '#F0F0F7' },
  centro:        { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F0F0F7' },
  textoInfo:     { marginTop: 12, color: '#6C63FF', fontSize: 14 },
  header:        { paddingTop: 50, paddingBottom: 20, paddingHorizontal: 20 },
  headerTitulo:  { fontSize: 24, fontWeight: '800', color: '#FFF' },
  headerSub:     { fontSize: 14, color: 'rgba(255,255,255,0.85)', marginTop: 4 },
  busca:         { margin: 16, backgroundColor: '#FFF', borderRadius: 12, paddingHorizontal: 16, paddingVertical: 12, fontSize: 14, color: '#333' },
  lista:         { paddingHorizontal: 16, paddingBottom: 20 },
  card:          { backgroundColor: '#FFF', borderRadius: 14, padding: 14, marginBottom: 10, flexDirection: 'row', alignItems: 'center' },
  avatar:        { width: 46, height: 46, borderRadius: 23, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  avatarTxt:     { color: '#FFF', fontWeight: '700', fontSize: 15 },
  cardNome:      { fontSize: 15, fontWeight: '700', color: '#1A1A2E' },
  cardEmail:     { fontSize: 13, color: '#6C63FF', marginTop: 2 },
  cardTel:       { fontSize: 12, color: '#999', marginTop: 2 },
  form:          { backgroundColor: '#FFF', margin: 16, borderRadius: 16, padding: 16 },
  formTitulo:    { fontSize: 16, fontWeight: '700', color: '#1A1A2E', marginBottom: 12 },
  avisoBox:      { backgroundColor: '#FFF3CD', borderRadius: 8, padding: 10, marginBottom: 10 },
  avisoTxt:      { fontSize: 13, color: '#856404' },
  input:         { borderWidth: 1.5, borderColor: '#E8E8F0', borderRadius: 10, paddingHorizontal: 14, paddingVertical: 12, fontSize: 14, color: '#333', marginBottom: 10, backgroundColor: '#FAFAFA' },
  botao:         { backgroundColor: '#FF6584', borderRadius: 10, paddingVertical: 14, alignItems: 'center', marginTop: 4 },
  botaoTxt:      { color: '#FFF', fontWeight: '700', fontSize: 15 },
  listaTitulo:   { fontSize: 15, fontWeight: '700', color: '#1A1A2E', paddingHorizontal: 16, marginBottom: 8 },
  vazio:         { textAlign: 'center', color: '#AAA', marginTop: 20, marginBottom: 40 },
  btnDel:        { width: 30, height: 30, borderRadius: 15, backgroundColor: '#FFE8ED', justifyContent: 'center', alignItems: 'center' },
  tabBar:        { flexDirection: 'row', backgroundColor: '#FFF', borderTopWidth: 1, borderTopColor: '#E8E8F0' },
  tab:           { flex: 1, alignItems: 'center', paddingVertical: 10, borderTopWidth: 3, borderTopColor: 'transparent' },
  tabAtiva:      { borderTopColor: '#6C63FF' },
  tabIcone:      { fontSize: 20 },
  tabTxt:        { fontSize: 12, color: '#999', marginTop: 2, fontWeight: '600' },
  tabTxtAtivo:   { color: '#6C63FF' },
});
