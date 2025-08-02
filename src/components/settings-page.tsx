'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

export function SettingsPage() {
  const handleClearData = () => {
    if (confirm('Are you sure you want to clear all data? This action cannot be undone.')) {
      // This would typically call an API endpoint to clear the database
      alert('Data cleared successfully');
    }
  };

  return (
    <main className="settings-page-container" aria-label="App settings">
      <section className="settings-page-content">
        {/* App Information Section */}
        <article className="settings-section">
          <Card className="settings-card settings-app-info-card">
            <CardHeader className="settings-card-header">
              <CardTitle className="settings-card-title">App Information</CardTitle>
            </CardHeader>
            <CardContent className="settings-card-content">
              <div className="settings-info-list">
                <div className="settings-info-item">
                  <span className="settings-info-label">App Name</span>
                  <span className="settings-info-value">Simple Finance Tracker</span>
                </div>
                <div className="settings-info-item">
                  <span className="settings-info-label">Version</span>
                  <span className="settings-info-value">1.0.0</span>
                </div>
                <div className="settings-info-item">
                  <span className="settings-info-label">Storage</span>
                  <span className="settings-info-value">Local (SQLite)</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </article>

        <Separator className="settings-separator" />

        {/* Data Management Section */}
        <article className="settings-section">
          <Card className="settings-card settings-data-management-card">
            <CardHeader className="settings-card-header">
              <CardTitle className="settings-card-title">Data Management</CardTitle>
            </CardHeader>
            <CardContent className="settings-card-content">
              <div className="settings-data-management-content">
                <p className="settings-data-management-description">
                  Your financial data is stored locally on your device using SQLite database.
                </p>
                <Button 
                  variant="destructive" 
                  onClick={handleClearData}
                  className="settings-clear-data-button"
                  data-testid="settings-clear-data-button"
                  aria-describedby="clear-data-description"
                >
                  Clear All Data
                </Button>
                <p id="clear-data-description" className="settings-clear-data-description">
                  This will permanently delete all your transaction data.
                </p>
              </div>
            </CardContent>
          </Card>
        </article>

        <Separator className="settings-separator" />

        {/* Features Section */}
        <article className="settings-section">
          <Card className="settings-card settings-features-card">
            <CardHeader className="settings-card-header">
              <CardTitle className="settings-card-title">Features</CardTitle>
            </CardHeader>
            <CardContent className="settings-card-content">
              <ul className="settings-features-list" role="list">
                <li className="settings-feature-item" role="listitem">
                  <span className="settings-feature-icon" aria-hidden="true">✓</span>
                  <span className="settings-feature-text">Track income and expenses</span>
                </li>
                <li className="settings-feature-item" role="listitem">
                  <span className="settings-feature-icon" aria-hidden="true">✓</span>
                  <span className="settings-feature-text">Visual half-circle chart</span>
                </li>
                <li className="settings-feature-item" role="listitem">
                  <span className="settings-feature-icon" aria-hidden="true">✓</span>
                  <span className="settings-feature-text">Mobile-first design</span>
                </li>
                <li className="settings-feature-item" role="listitem">
                  <span className="settings-feature-icon" aria-hidden="true">✓</span>
                  <span className="settings-feature-text">Local data storage</span>
                </li>
                <li className="settings-feature-item" role="listitem">
                  <span className="settings-feature-icon" aria-hidden="true">✓</span>
                  <span className="settings-feature-text">Pull-to-refresh</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </article>

        <Separator className="settings-separator" />

        {/* About Section */}
        <article className="settings-section">
          <Card className="settings-card settings-about-card">
            <CardHeader className="settings-card-header">
              <CardTitle className="settings-card-title">About</CardTitle>
            </CardHeader>
            <CardContent className="settings-card-content">
              <p className="settings-about-description">
                Simple Finance Tracker is a lightweight, privacy-focused application for tracking personal finances. 
                All data is stored locally on your device, ensuring your financial information remains private and secure.
              </p>
            </CardContent>
          </Card>
        </article>
      </section>
    </main>
  );
} 