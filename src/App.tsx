import React, { useState } from 'react';
import styled, { ThemeProvider, createGlobalStyle } from 'styled-components';

// Theme definition
const theme = {
  colors: {
    primary: '#1890ff',
    primaryHover: '#40a9ff',
    success: '#52c41a',
    warning: '#faad14',
    error: '#f5222d',
    text: '#262626',
    textSecondary: '#8c8c8c',
    background: '#f0f2f5',
    white: '#ffffff',
    border: '#d9d9d9',
    shadow: 'rgba(0, 0, 0, 0.15)',
  },
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
  },
  borderRadius: '6px',
  fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
};

// Global styles
const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: ${theme.fontFamily};
    background-color: ${theme.colors.background};
    color: ${theme.colors.text};
    line-height: 1.5;
  }
`;

// Styled components
const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: ${theme.spacing.lg};
`;

const Header = styled.header`
  background: ${theme.colors.white};
  padding: ${theme.spacing.md} ${theme.spacing.lg};
  border-radius: ${theme.borderRadius};
  box-shadow: 0 2px 8px ${theme.colors.shadow};
  margin-bottom: ${theme.spacing.lg};
`;

const Title = styled.h1`
  color: ${theme.colors.text};
  font-size: 28px;
  font-weight: 600;
  margin-bottom: ${theme.spacing.sm};
`;

const Subtitle = styled.p`
  color: ${theme.colors.textSecondary};
  font-size: 16px;
`;

const CardGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: ${theme.spacing.lg};
  margin-bottom: ${theme.spacing.xl};
`;

const Card = styled.div<{ variant?: 'primary' | 'success' | 'warning' }>`
  background: ${theme.colors.white};
  border-radius: ${theme.borderRadius};
  padding: ${theme.spacing.lg};
  box-shadow: 0 2px 8px ${theme.colors.shadow};
  border-left: 4px solid ${props => {
    switch (props.variant) {
      case 'success': return theme.colors.success;
      case 'warning': return theme.colors.warning;
      default: return theme.colors.primary;
    }
  }};
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 16px ${theme.colors.shadow};
  }
`;

const CardTitle = styled.h3`
  font-size: 18px;
  font-weight: 600;
  margin-bottom: ${theme.spacing.sm};
  color: ${theme.colors.text};
`;

const CardValue = styled.div`
  font-size: 32px;
  font-weight: 700;
  color: ${theme.colors.primary};
  margin-bottom: ${theme.spacing.sm};
`;

const CardDescription = styled.p`
  color: ${theme.colors.textSecondary};
  font-size: 14px;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: ${theme.spacing.md};
  flex-wrap: wrap;
`;

const Button = styled.button<{ variant?: 'primary' | 'secondary' | 'danger' }>`
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  border-radius: ${theme.borderRadius};
  border: none;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  font-size: 14px;

  ${props => {
    switch (props.variant) {
      case 'secondary':
        return `
          background: ${theme.colors.white};
          color: ${theme.colors.text};
          border: 1px solid ${theme.colors.border};
          &:hover { border-color: ${theme.colors.primary}; color: ${theme.colors.primary}; }
        `;
      case 'danger':
        return `
          background: ${theme.colors.error};
          color: white;
          &:hover { background: #ff4d4f; }
        `;
      default:
        return `
          background: ${theme.colors.primary};
          color: white;
          &:hover { background: ${theme.colors.primaryHover}; }
        `;
    }
  }}

  &:active {
    transform: translateY(1px);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const TransactionList = styled.div`
  background: ${theme.colors.white};
  border-radius: ${theme.borderRadius};
  box-shadow: 0 2px 8px ${theme.colors.shadow};
  overflow: hidden;
`;

const TransactionItem = styled.div<{ type: 'credit' | 'debit' }>`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: ${theme.spacing.md} ${theme.spacing.lg};
  border-bottom: 1px solid #f0f0f0;

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    background: #fafafa;
  }
`;

const TransactionInfo = styled.div`
  flex: 1;
`;

const TransactionTitle = styled.div`
  font-weight: 500;
  margin-bottom: ${theme.spacing.xs};
`;

const TransactionDate = styled.div`
  color: ${theme.colors.textSecondary};
  font-size: 12px;
`;

const TransactionAmount = styled.div<{ type: 'credit' | 'debit' }>`
  font-weight: 600;
  font-size: 16px;
  color: ${props => props.type === 'credit' ? theme.colors.success : theme.colors.error};
`;

// Types
interface Transaction {
  id: number;
  title: string;
  date: string;
  amount: number;
  type: 'credit' | 'debit';
}

// Main component
const BankingDashboard: React.FC = () => {
  const [transactions] = useState<Transaction[]>([
    { id: 1, title: 'Salary Deposit', date: '2025-08-03', amount: 5000, type: 'credit' },
    { id: 2, title: 'Grocery Store', date: '2025-08-02', amount: 120.50, type: 'debit' },
    { id: 3, title: 'Investment Return', date: '2025-08-01', amount: 250, type: 'credit' },
    { id: 4, title: 'Utility Bill', date: '2025-07-31', amount: 85.30, type: 'debit' },
  ]);

  const totalBalance = transactions.reduce((acc, transaction) => {
    return transaction.type === 'credit' ? acc + transaction.amount : acc - transaction.amount;
  }, 10000);

  const handleTransfer = () => {
    alert('Transfer functionality would be implemented here');
  };

  const handleDeposit = () => {
    alert('Deposit functionality would be implemented here');
  };

  const handleWithdraw = () => {
    alert('Withdraw functionality would be implemented here');
  };

  return (
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <Container>
        <Header>
          <Title>Banking Dashboard</Title>
          <Subtitle>Manage your finances with confidence and security</Subtitle>
        </Header>

        <CardGrid>
          <Card variant="primary">
            <CardTitle>Total Balance</CardTitle>
            <CardValue>${totalBalance.toLocaleString()}</CardValue>
            <CardDescription>Available across all accounts</CardDescription>
          </Card>

          <Card variant="success">
            <CardTitle>Monthly Income</CardTitle>
            <CardValue>$5,250</CardValue>
            <CardDescription>+12% from last month</CardDescription>
          </Card>

          <Card variant="warning">
            <CardTitle>Monthly Expenses</CardTitle>
            <CardValue>$2,840</CardValue>
            <CardDescription>Track your spending</CardDescription>
          </Card>
        </CardGrid>

        <ButtonGroup>
          <Button variant="primary" onClick={handleTransfer}>
            Transfer Money
          </Button>
          <Button variant="secondary" onClick={handleDeposit}>
            Make Deposit
          </Button>
          <Button variant="danger" onClick={handleWithdraw}>
            Withdraw
          </Button>
        </ButtonGroup>

        <div style={{ marginTop: theme.spacing.xl }}>
          <CardTitle style={{ marginBottom: theme.spacing.md }}>Recent Transactions</CardTitle>
          <TransactionList>
            {transactions.map(transaction => (
              <TransactionItem key={transaction.id} type={transaction.type}>
                <TransactionInfo>
                  <TransactionTitle>{transaction.title}</TransactionTitle>
                  <TransactionDate>{transaction.date}</TransactionDate>
                </TransactionInfo>
                <TransactionAmount type={transaction.type}>
                  {transaction.type === 'credit' ? '+' : '-'}${Math.abs(transaction.amount).toLocaleString()}
                </TransactionAmount>
              </TransactionItem>
            ))}
          </TransactionList>
        </div>
      </Container>
    </ThemeProvider>
  );
};

export default BankingDashboard;