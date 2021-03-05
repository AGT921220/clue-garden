import React from 'react';
import {Text, ScrollView, StyleSheet, View, ImageBackground, Image} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { scale } from 'react-native-size-matters';

import TopBar from '../components/TopBar';
import { Colors, Dimen, Fonts } from '../constants';
import { translate as t } from '../intl';

import background from '../assets/line-background.png';
import separator from '../assets/line-arrow-brown.png';


const Terms = () => {
  return (
    <LinearGradient style={styles.background} colors={[Colors.WHITE, Colors.PINK]}>
        <ImageBackground style={styles.background} source={background} resizeMode="cover" >

        <TopBar />
      <ScrollView contentContainerStyle={styles.self}>
        <View style={styles.titleContainer}>
          <Text style={styles.title}>{t('Terms & Conditions')}</Text>
        </View>

          <Image resizeMode="contain" style={styles.separator} source={separator} />


          <Text style={styles.paragraph}>{t('Welcome to ClueGarden! Please only use this service if you agree with the following terms and conditions.')}</Text>

        <Text style={styles.subtitle}>{t('Privacy Policy')}</Text>
        <Text style={styles.paragraph}>{t('We take your privacy seriously, and we are committed to protecting your personal data. Please refer to our privacy policy for information on how we collect and use it. You agree that your use of ClueGarden is subject to our privacy policy.')}</Text>

        <Text style={styles.subtitle}>{t('Using our Service')}</Text>
        <Text style={styles.paragraph}>{t('You may use ClueGarden only if you are 13 years or older and are not barred from using the service under applicable law. To make a purchase via ClueGarden, you must be 18 years or older and capable of forming a binding contract.')}</Text>
        <Text style={styles.paragraph}>{t('You understand and agree that our service and any information you learn from ClueGarden are not intended, designed, or implied to diagnose, prevent, or treat any condition or disease, to ascertain the state of your health, or to be a substitute for professional medical care.')}</Text>
        <Text style={styles.paragraph}>{t('Not all activities suggested on ClueGarden are suitable for everyone. Do not use the application while driving, operating heavy machinery, or performing other tasks that require attention and concentration. You understand and agree that you are solely responsible for your use of ClueGarden.')}</Text>

        <Text style={styles.subtitle}>{t('Changes to our Service')}</Text>
        <Text style={styles.paragraph}>{t('Our service is evolving over time, so we may change or discontinue all or any part of it, at any time and without notice, at our sole discretion.')}</Text>

        <Text style={styles.subtitle}>{t('Access')}</Text>
        <Text style={styles.paragraph}>{t('If we provide you with a user ID and password to access restricted areas, you must ensure that the user ID and password are kept confidential.')}</Text>
        <Text style={styles.paragraph}>{t('You agree not to disclose your password to any third party. You must notify us immediately upon becoming aware of any breach of security or unauthorized use of your account.')}</Text>
        <Text style={styles.paragraph}>{t('ClueGarden may disable your user ID and password at ClueGarden’s sole discretion without notice or explanation.')}</Text>

        <Text style={styles.subtitle}>{t('User Content')}</Text>
        <Text style={styles.paragraph}>{t('Your written reflections, profile picture, and other user content must not be illegal or unlawful, must not infringe any third party\'s legal rights, and must not be capable of giving rise to legal action whether against you, ClueGarden or a third party.')}</Text>
        <Text style={styles.paragraph}>{t('You must not submit any user content to ClueGarden that is or has ever been thesubject of any threatened or actual legal proceedings or other similar complaint.')}</Text>
        <Text style={styles.paragraph}>{t('ClueGarden will not assume any legal responsibility for any infringement caused by any user, and that responsibility will fall solely on the user. ClueGarden reserves the right to edit or remove any material submitted to us.')}</Text>

        <Text style={styles.subtitle}>{t('Content Ownership')}</Text>
        <Text style={styles.paragraph}>{t('ClueGarden exclusively owns all right, title and interest in and to the service we provide and its content, including all associated intellectual property rights. You acknowledge that our service and content are protected by copyright, trademark, and other laws of the United States and foreign countries.')}</Text>
        <Text style={styles.paragraph}>{t('You agree not to remove, alter or obscure any copyright, trademark, service mark or other proprietary rights notices incorporated in or accompanying the Services or Content.')}</Text>

        <Text style={styles.subtitle}>{t('Purchases')}</Text>
        <Text style={styles.paragraph}>{t('ClueGarden offers a service which you can purchase as a monthly subscription or one-time payment. We may ask you to supply relevant information, such as your credit card number, the expiration date of your credit card and your billing address.')}</Text>
        <Text style={styles.paragraph}>{t('You represent and warrant that you have the legal right to use all payment method(s) represented by any such payment information. The amounts due and payable by you will be presented to you before you place your order.')}</Text>
        <Text style={styles.paragraph}>{t('If you choose to initiate a payment, you authorize us to provide your payment information to third-party service providers so we can complete your order and agree:')}</Text>
        <Text style={styles.paragraph}>{t('- to pay the applicable fees and any taxes,')}</Text>
        <Text style={styles.paragraph}>{t('- that ClueGarden may charge your credit card or third-party payment processing account, including, but not limited to, your account with the app store or distribution platform where ClueGarden is made available, for verification, pre-authorization and payment purposes,')}</Text>
        <Text style={styles.paragraph}>{t('- to bear any additional charges that your app provider, bank or other financial service provider may levy on you as well as any taxes or fees that may apply.')}</Text>
        <Text style={styles.paragraph}>{t('You’ll receive a confirmation email after we confirm the payment for your order. Your order is not binding on ClueGarden until accepted and confirmed by us. All payments made are non-refundable and non-transferable except as expressly provided in these terms.')}</Text>
        <Text style={styles.paragraph}>{t('If you have any concerns or objections regarding charges, you agree to raise them with us first and you agree not to cancel or reject any credit card or third-party payment processing charges unless you have made a reasonable attempt at resolving the matter directly with ClueGarden.')}</Text>
        <Text style={styles.paragraph}>{t('ClueGarden reserves the right to not process or to cancel your order in certain circumstances, for example, if your credit card is declined, if we suspect the request or order is fraudulent, or in other circumstances we deem appropriate at our sole discretion.')}</Text>
        <Text style={styles.paragraph}>{t('ClueGarden also reserves the right, at our sole discretion, to take steps to verify your identity in connection with your order. You may need to provide additional information to verify your identity before completing your order. We will either not charge you or refund the charges for orders that we do not process or cancel.')}</Text>

        <Text style={styles.subtitle}>{t('Changes to Pricing')}</Text>
        <Text style={styles.paragraph}>{t('ClueGarden reserves the right to change its pricing terms for subscriptions at any time and we will notify you in advance of such changes becoming effective. Changes to the pricing terms will not apply retroactively and will only apply for subscription renewals after such changed pricing terms have been communicated to you.')}</Text>
        <Text style={styles.paragraph}>{t('If you do not agree with the changes to ClueGarden’s pricing terms then you may choose not to renew your subscription.')}</Text>

        <Text style={styles.subtitle}>{t('Future Functionality')}</Text>
        <Text style={styles.paragraph}>{t('You agree that your purchases are not contingent on the delivery of any future functionality or features, or dependent on any oral or written public comments made by ClueGarden regarding future functionality or features.')}</Text>

        <Text style={styles.subtitle}>{t('Termination')}</Text>
        <Text style={styles.paragraph}>{t('We may terminate or suspend access to our service immediately, without prior notice or liability, for any reason whatsoever, including without limitation, if you breach these terms and conditions. Upon termination, your right to use the service will immediately cease.')}</Text>
        <Text style={styles.paragraph}>{t('All provisions of these terms and conditions which by their nature should survive termination shall survive termination.')}</Text>

        <Text style={styles.subtitle}>{t('No Warranties')}</Text>
        <Text style={styles.paragraph}>{t('This service is provided “as is” without any representations or warranties, expressed or implied. Without prejudice to the generality of the foregoing, ClueGarden does not warrant that:')}</Text>
        <Text style={styles.paragraph}>{t('- this service will be constantly available, or available at all, or')}</Text>
        <Text style={styles.paragraph}>{t('- the information on this platform is complete, true, accurate or non-misleading.')}</Text>

        <Text style={styles.subtitle}>{t('Limitations of liability')}</Text>
        <Text style={styles.paragraph}>{t('ClueGarden will not be liable to you in relation to the contents of, or use of, or otherwise in connection with, this application:')}</Text>
        <Text style={styles.paragraph}>{t('- for any indirect, special or consequential loss, or')}</Text>
        <Text style={styles.paragraph}>{t('- for any business losses, loss of revenue, income, profits or anticipated savings, loss of contracts or business relationships, loss of reputation or goodwill, or loss or corruption of information or data.')}</Text>
        <Text style={styles.paragraph}>{t('These limitations of liability apply even if ClueGarden has been expressly advised of the potential loss.')}</Text>

        <Text style={styles.subtitle}>{t('Indemnity')}</Text>
        <Text style={styles.paragraph}>{t('You will indemnify and hold harmless ClueGarden and its officers, directors, employee and agents, from and against any claims, disputes, demands, liabilities, damages, losses, and costs and expenses, including, without limitation, reasonable legal and accounting fees, arising out of or in any way connected with your access to or use of our service or content or your violation of these terms.')}</Text>

        <Text style={styles.subtitle}>{t('Changes to Terms and Conditions')}</Text>
        <Text style={styles.paragraph}>{t('We reserve the right, at our sole discretion, to modify or replace these terms and conditions at any time. If a revision is material we will try to provide at least 30 days notice prior to any new terms taking effect. What constitutes a material change will be determined at our sole discretion.')}</Text>
        <Text style={styles.paragraph}>{t('By continuing to access or use our service after those revisions become effective, you agree to be bound by the revised terms and conditions. If you do not agree to the new terms and conditions, please stop using the service.')}</Text>

        <Text style={styles.subtitle}>{t('Governing Law')}</Text>
        <Text style={styles.paragraph}>{t('These terms and conditions shall be governed and construed in accordance with the laws of North Carolina, United States, without regard to its conflict of law provisions.')}</Text>
        <Text style={styles.paragraph}>{t('Our failure to enforce any right or provision of these terms and conditions will not be considered a waiver of those rights. If any provision of these terms and conditions is held to be invalid or unenforceable by a court, the remaining provisions of these terms and conditions will remain in effect. These terms and conditions constitute the entire agreement between us regarding our service, and supersede and replace any prior agreements.')}</Text>

        <Text style={styles.subtitle}>{t('Unenforceable provisions')}</Text>
        <Text style={styles.paragraph}>{t('If any provision of this disclaimer is, or is found to be, unenforceable under applicable law, it will not affect the enforceability of the other provisions.')}</Text>

        <Text style={styles.subtitle}>{t('Contact Us')}</Text>
        <Text style={styles.paragraph}>{t('If you have any questions about these terms and conditions, please contact us.')}</Text>

        <Text style={styles.subtitle}>{t('Thank you. And now, enjoy ClueGarden!')}</Text>
      </ScrollView>
        </ImageBackground>

    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  self: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    paddingBottom: scale(100),
    paddingHorizontal: scale(20),
  },
  titleContainer: {
    paddingBottom: scale(8),
    width: '100%',
  },
    separator: {
        width: '90%',
        height: scale(25),
        marginBottom: scale(15),
        marginHorizontal: scale(10),
    },
  title: {
    color: Colors.TITLES,
    fontFamily: Fonts.BOLD,
    fontSize: scale(24),
    alignSelf: 'center',
  },
  subtitle: {
    color: Colors.DARK_TEXT,
    fontFamily: Fonts.BOLD,
    fontSize: scale(16),
    marginVertical: scale(8),
    marginBottom: scale(6),
  },
  paragraph: {
    color: Colors.DARK_TEXT,
    fontFamily: Fonts.REGULAR,
    fontSize: scale(16),
    marginVertical: scale(8),
  },
});

export default Terms;
