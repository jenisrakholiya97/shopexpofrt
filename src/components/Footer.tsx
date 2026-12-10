import React from 'react'
import { COMPANY_INFO } from '../data/company'
import { VniLogo } from './VniLogo'

export const Footer: React.FC = () => {
  return (
    <footer>
      <div className="wrap">
        <div className="grid">
          <div>
            <div style={{ marginBottom: '12px' }}>
              <VniLogo size="sm" />
            </div>
            <strong>{COMPANY_INFO.name}</strong>
            <br />
            {COMPANY_INFO.footerAddress}
          </div>
          <div>
            {COMPANY_INFO.email}
            <br />
            {COMPANY_INFO.phoneDisplay}
          </div>
        </div>
        <div>© {COMPANY_INFO.name}</div>
      </div>
    </footer>
  )
}
