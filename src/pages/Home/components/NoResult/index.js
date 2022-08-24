import className from 'classnames/bind';
import styles from './NoResult.module.scss';
const cx = className.bind(styles);
function NoResult() {
    return (
        <div className={cx('no-result-container')}>
            <div className={cx('noresult-content', 'm-t-60')}>
                <div className={cx('no-result-icon')}>
                    <i className={cx('no-result-icon__icon-brackets', 'fa-thin fa-brackets-curly')}></i>
                    <i className={cx('no-result-icon__icon-search', 'fa-thin fa-magnifying-glass')}></i>
                </div>
            </div>
            <span style={{ color: 'rgb(79 120 84)', fontSize: '16px', fontWeight: '700' }}>No saved queries yet</span>
            <br />
            <span>Start saving your aggregations and find queries, you'll see them here.</span>
            <br />
            <span style={{ lineHeight: '60px' }}>Not sure where to start? </span>
            <a
                className={cx('visit-docs')}
                onClick={() => window.open('https://www.mongodb.com/docs/compass/current/query/queries/')}
            >
                {' '}
                Visit our Docs →
            </a>
        </div>
    );
}

export default NoResult;
