import pandas as pd
import numpy as np

def compute_rsi(series: pd.Series, period: int = 14) -> pd.Series:
    delta = series.diff()
    gain = (delta.where(delta > 0, 0)).rolling(window=period).mean()
    loss = (-delta.where(delta < 0, 0)).rolling(window=period).mean()
    rs = gain / (loss.replace(0, np.nan))
    rsi = 100 - (100 / (1 + rs))
    return rsi.fillna(50)

def compute_macd(series: pd.Series, fast: int = 12, slow: int = 26, signal: int = 9):
    exp1 = series.ewm(span=fast, adjust=False).mean()
    exp2 = series.ewm(span=slow, adjust=False).mean()
    macd = exp1 - exp2
    signal_line = macd.ewm(span=signal, adjust=False).mean()
    hist = macd - signal_line
    return macd, signal_line, hist

def compute_atr(df: pd.DataFrame, period: int = 14) -> pd.Series:
    high = df['High']
    low = df['Low']
    close = df['Close'].shift(1)
    
    tr1 = high - low
    tr2 = (high - close).abs()
    tr3 = (low - close).abs()
    
    tr = pd.concat([tr1, tr2, tr3], axis=1).max(axis=1)
    atr = tr.rolling(window=period).mean()
    return atr.bfill().fillna(0)

def generate_features(df: pd.DataFrame) -> pd.DataFrame:
    data = df.copy()
    
    # 1. Returns
    data['Daily_Return'] = data['Close'].pct_change().fillna(0)
    data['Log_Return'] = np.log(data['Close'] / data['Close'].shift(1)).fillna(0)
    data['Percentage_Change'] = data['Daily_Return'] * 100
    
    # 2. Moving Averages
    data['MA20'] = data['Close'].rolling(window=20).mean().bfill()
    data['MA50'] = data['Close'].rolling(window=50).mean().bfill()
    data['MA100'] = data['Close'].rolling(window=100).mean().bfill()
    data['EMA20'] = data['Close'].ewm(span=20, adjust=False).mean()
    
    # 3. Oscillators & Indicators
    data['RSI'] = compute_rsi(data['Close'], period=14)
    
    macd, signal, hist = compute_macd(data['Close'])
    data['MACD'] = macd
    data['MACD_Signal'] = signal
    data['MACD_Hist'] = hist
    
    # 4. Bollinger Bands
    data['BB_Middle'] = data['Close'].rolling(window=20).mean()
    std20 = data['Close'].rolling(window=20).std().fillna(0)
    data['BB_Upper'] = data['BB_Middle'] + (std20 * 2)
    data['BB_Lower'] = data['BB_Middle'] - (std20 * 2)
    data['BB_Middle'] = data['BB_Middle'].bfill()
    data['BB_Upper'] = data['BB_Upper'].bfill()
    data['BB_Lower'] = data['BB_Lower'].bfill()
    
    # 5. Volatility & ATR
    data['Volatility'] = data['Daily_Return'].rolling(window=20).std() * np.sqrt(252)
    data['Volatility'] = data['Volatility'].bfill().fillna(0)
    data['ATR'] = compute_atr(data, period=14)
    
    # 6. Momentum & Lags
    data['Momentum'] = data['Close'] - data['Close'].shift(10)
    data['Momentum'] = data['Momentum'].bfill().fillna(0)
    
    data['Lag_1'] = data['Close'].shift(1).bfill()
    data['Lag_2'] = data['Close'].shift(2).bfill()
    data['Lag_3'] = data['Close'].shift(3).bfill()
    data['Lag_5'] = data['Close'].shift(5).bfill()
    
    return data
