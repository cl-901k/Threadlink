import React from 'react'

function App() {
  return (
    <div style={{ 
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      <div style={{ 
        background: 'white',
        borderRadius: '24px',
        padding: '40px',
        maxWidth: '600px',
        width: '100%',
        textAlign: 'center',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
      }}>
        <div style={{ 
          width: '80px',
          height: '80px',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          borderRadius: '50%',
          margin: '0 auto 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <span style={{ 
            color: 'white',
            fontSize: '32px',
            fontWeight: 'bold'
          }}>T</span>
        </div>
        
        <h1 style={{ 
          fontSize: '36px',
          fontWeight: 'bold',
          color: '#2d3748',
          marginBottom: '12px'
        }}>
          Threadlink Apparel
        </h1>
        
        <p style={{ 
          color: '#718096',
          fontSize: '18px',
          marginBottom: '32px'
        }}>
          Premium Fashion E-Commerce Platform
        </p>
        
        <div style={{ 
          background: '#f7fafc',
          borderRadius: '12px',
          padding: '24px',
          marginBottom: '32px',
          textAlign: 'left'
        }}>
          <h2 style={{ 
            fontSize: '18px',
            fontWeight: '600',
            color: '#4a5568',
            marginBottom: '16px'
          }}>
            🎉 Setup Complete!
          </h2>
          
          <ul style={{ 
            listStyle: 'none',
            padding: '0',
            margin: '0'
          }}>
            <li style={{ 
              padding: '8px 0',
              borderBottom: '1px solid #e2e8f0',
              display: 'flex',
              alignItems: 'center'
            }}>
              <span style={{ 
                color: '#48bb78',
                marginRight: '12px',
                fontWeight: 'bold'
              }}>✓</span>
              <span>React 18.2.0 Installed</span>
            </li>
            <li style={{ 
              padding: '8px 0',
              borderBottom: '1px solid #e2e8f0',
              display: 'flex',
              alignItems: 'center'
            }}>
              <span style={{ 
                color: '#48bb78',
                marginRight: '12px',
                fontWeight: 'bold'
              }}>✓</span>
              <span>Vite Development Server Running</span>
            </li>
            <li style={{ 
              padding: '8px 0',
              display: 'flex',
              alignItems: 'center'
            }}>
              <span style={{ 
                color: '#4299e1',
                marginRight: '12px',
                fontWeight: 'bold'
              }}>→</span>
              <span>Ready to build your e-commerce site</span>
            </li>
          </ul>
        </div>
        
        <div style={{ 
          display: 'flex',
          gap: '16px',
          justifyContent: 'center',
          flexWrap: 'wrap'
        }}>
          <button style={{ 
            background: '#4299e1',
            color: 'white',
            border: 'none',
            padding: '12px 24px',
            borderRadius: '8px',
            fontSize: '16px',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.2s'
          }}
          onMouseOver={(e) => e.target.style.background = '#3182ce'}
          onMouseOut={(e) => e.target.style.background = '#4299e1'}>
            View Demo
          </button>
          
          <button style={{ 
            background: 'transparent',
            color: '#4299e1',
            border: '2px solid #4299e1',
            padding: '12px 24px',
            borderRadius: '8px',
            fontSize: '16px',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.2s'
          }}
          onMouseOver={(e) => e.target.style.background = '#ebf8ff'}
          onMouseOut={(e) => e.target.style.background = 'transparent'}>
            Learn More
          </button>
        </div>
        
        <p style={{ 
          marginTop: '32px',
          color: '#a0aec0',
          fontSize: '14px'
        }}>
          Your app is running at <a 
            href="http://localhost:5173" 
            style={{ 
              color: '#4299e1',
              textDecoration: 'none',
              fontWeight: '600'
            }}
          >http://localhost:3000</a>
        </p>
      </div>
    </div>
  )
}

export default App