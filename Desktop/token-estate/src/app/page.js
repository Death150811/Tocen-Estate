export default function Home() {
  const assets = [
    { type: '🏠 Недвижимость', name: 'Фракционный токен квартиры', description: 'Деление права собственности на квартиру через токены' },
    { type: '🎨 Искусство', name: 'Токенизация картины', description: 'Фракционное владение дорогими произведениями искусства' },
    { type: '🎵 Музыка', name: 'Фан-инвестирование', description: 'Возможность инвестировать в карьеру музыканта через токены' },
    { type: '🕹️ Игровые активы', name: 'NFT предметы', description: 'Цифровые предметы для игр и метавселенных' },
  ];

  return (
    <div>
      <h1 style={{ color: '#111', marginBottom: '20px' }}>Token Estate - Demo Platform</h1>
      <p style={{ marginBottom: '20px' }}>
        Минимальная рабочая версия платформы токенизации активов. Показывает примеры различных активов и их описание.
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
        {assets.map((asset, index) => (
          <div key={index} style={{
            backgroundColor: '#fff',
            padding: '15px',
            borderRadius: '8px',
            boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
            width: '220px'
          }}>
            <h2 style={{ margin: '0 0 10px 0' }}>{asset.type}</h2>
            <h3 style={{ margin: '0 0 10px 0', color: '#333' }}>{asset.name}</h3>
            <p style={{ margin: 0, fontSize: '14px', color: '#555' }}>{asset.description}</p>
          </div>
        ))}
      </div>

      <p style={{ marginTop: '30px', fontStyle: 'italic' }}>
        Этот минимальный вариант можно сразу показывать организаторам Solana Day. Работает после npm install и npm run dev.
      </p>
    </div>
  )
}